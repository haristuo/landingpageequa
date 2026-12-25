import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { eligible, tools, counterBody, funnel, publicView } from '../src/lib/statistics.js'
import { choiceLifetime, pruneChoices, policyVersion, preference, preferenceKey, records, saveChoice, snapshot } from '../src/lib/consent.js'
import { pages } from '../src/pages.js'
const origin = 'https://useequa.com'
test('Only public canonical pages on the real host with consent', () => {
  for (const id of ['', ...Object.keys(pages)]) {
    for (const prefix of ['/', '/en/']) {
      const url = origin + prefix + (id ? id + '/' : '')
      assert.equal(eligible(url, '', 'yes'), !['datenschutz','impressum','app-datenschutz', 'nutzungsbedingungen'].includes(id))
      assert.equal(eligible(url, '', ''), false)
      assert.equal(eligible(url, '', 'no'), false)
    }
  }
  for (const path of ['/friend-qr/', '/en/friend-qr/', '/konto/', '/en/konto/', '/rechner/sub/', '/?code=test', '/#leave=test', '/kosten/', '/rechner/#token=test']) {
    assert.equal(eligible(origin + path, '', 'yes'), false)
    assert.equal(eligible(origin, origin + path, 'yes'), false)
  }
  assert.equal(eligible('http://localhost:4627/', '', 'yes'), false)
  assert.equal(eligible(origin + '/en/rechner/#tool', 'https://www.google.com/', 'yes'), true)
})
test('Analytics rejects custom data and strips fragments', () => {
  globalThis.location = new URL(origin + '/en/miete/#tool')
  globalThis.document = {referrer:''}
  mockStorage()
  saveChoice('en', true, false)
  assert.equal(publicView({type:'event'}), null)
  assert.deepEqual(publicView({type:'pageview',url:origin+'/secret/', properties:{test:true}}),
    {type:'pageview',url:origin+'/en/miete/'})
  saveChoice('en', false, true)
  assert.equal(publicView({type:'pageview'}), null)
})
test('Only listed tools, languages and steps enter the RPC', async () => {
  const sql = await readFile('supabase/migrations/002_web_daily.sql','utf8')
  for (const id of tools) {
    assert.ok(sql.includes("'"+id+"'"))
    assert.deepEqual(JSON.parse(counterBody('en',id,'result')), {p_lang:'en',p_page:id,p_step:'result'})
  }
  assert.equal(tools.size,31)
  assert.equal(counterBody('de','konto','start'),null)
  assert.equal(counterBody('de','reisen','12.50'),null)
  assert.equal(counterBody('Alice','reisen','start'),null)
})
test('No examples, no duplicates, same language until unload', () => {
  const calls=[]
  const f=funnel((...x)=>calls.push(x))
  f.valid();f.share();f.reset();f.valid()
  assert.deepEqual(calls,[])
  f.edit('de');f.edit('en');f.reset();f.valid();f.share()
  assert.deepEqual(calls,[['de','start']])
  f.edit('en');f.share();f.share();f.valid();f.reset();f.edit('en');f.valid()
  assert.deepEqual(calls,[['de','start'],['de','result'],['de','share']])
})

function mockStorage() {
  const values = new Map()
  globalThis.localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  }
  globalThis.window = new EventTarget()
  return values
}

test('Only explicit choices for each purpose apply, logging is local and bounded', () => {
  const storage = mockStorage()
  assert.equal(preference('visits'), 'no')
  assert.equal(preference('calculators'), 'no')
  for (const visits of [true, false]) for (const calculators of [true, false]) {
    saveChoice('de', visits, calculators)
    assert.equal(preference('calculators'), calculators ? 'yes' : 'no')
    assert.equal(preference('visits'), visits ? 'yes' : 'no')
    assert.equal(preference('unknown'), 'no')
  }
  const history = records(snapshot())
  assert.equal(storage.size, 1)
  assert.equal(history.length, 1)
  assert.deepEqual(history.at(-1), {
    time: new Date(history.at(-1).time).toISOString(),
    version: policyVersion, necessary: true, visits: false, calculators: false, lang: 'de'
  })
  for (let i=0; i<12; i++) saveChoice('en', true, true)
  assert.equal(records(snapshot()).length, 1)
})

test('Outdated, malformed or missing records cannot grant consent', () => {
  const storage = mockStorage()
  storage.set('equa-statistics-v1', 'no')
  assert.equal(snapshot(), Date.now() < Date.parse('2027-06-22T00:00:00Z') ? 'declined' : '')
  storage.set('equa-statistics-v1', 'yes')
  assert.equal(snapshot(), '')
  saveChoice('en', true, true)
  assert.equal(storage.has('equa-statistics-v1'), false)
  const [valid] = records(snapshot())
  for(const invalid of [{version:1}, {time:'bad'}, {visits:'true'}, {lang:'XX'}, {necessary:false}]) {
    storage.set(preferenceKey, JSON.stringify([{...valid,...invalid}]))
    assert.equal(preference('visits'), 'no')
    assert.equal(preference('calculators'), 'no')
  }
  storage.set(preferenceKey, '{')
  assert.deepEqual(records(snapshot()), [])
})

test('If storage fails, do not continue to use an earlier grant', () => {
  const storage = mockStorage()
  saveChoice('de', true, true)
  globalThis.localStorage.setItem = () => { throw new Error('Blocked') }
  saveChoice('de', false, false)
  assert.equal(storage.has(preferenceKey), false)
  assert.equal(preference('visits'), 'no')
  assert.equal(preference('calculators'), 'no')
  mockStorage()
  saveChoice('de', false, false)
})

test('180 day expiry is enforced even before timers run and old grants never revive', () => {
  const storage = mockStorage()
  saveChoice('de', true, true)
  const raw = snapshot()
  const [entry] = records(raw)
  const then = Date.parse(entry.time)
  assert.equal(choiceLifetime, 180 * 86400000)
  assert.deepEqual(records(raw, then + choiceLifetime - 1), [entry])
  assert.deepEqual(records(raw, then + choiceLifetime), [])
  assert.deepEqual(records(raw, then - 1), [])
  storage.set(preferenceKey, JSON.stringify([{...entry,time:new Date(then-choiceLifetime).toISOString()}]))
  assert.equal(preference('visits'), 'no')
  assert.equal(pruneChoices(), null)
  assert.equal(storage.has(preferenceKey), false)
  const old = {...entry, version: 2}
  const refused = {...old, visits:false, calculators:false}
  storage.set('equa-lang', 'en')
  storage.set(preferenceKey, JSON.stringify([old,refused]))
  assert.equal(pruneChoices(), then + choiceLifetime)
  assert.deepEqual(JSON.parse(storage.get(preferenceKey)),[refused])
  assert.equal(storage.has('equa-lang'), false)
  storage.set(preferenceKey, JSON.stringify([refused,old]))
  assert.equal(snapshot(),'')
  assert.equal(pruneChoices(),null)
  assert.equal(storage.size,0)
})

test('The versioned notice matches both privacy controls', async () => {
  const { translations } = await import('../src/i18n.js')
  const saved = JSON.parse(await readFile('docs/consent/v' + policyVersion + '.json', 'utf8'))
  for (const language of ['de', 'en']) assert.deepEqual(saved[language], translations[language].privacy)
})
