import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { eligible, tools, counterBody, funnel, publicView } from '../src/lib/statistics.js'
import { pages } from '../src/pages.js'
const origin = 'https://useequa.com'
test('Only public canonical pages on the real host with consent', () => {
  for (const id of ['', ...Object.keys(pages)]) {
    for (const prefix of ['/', '/en/']) {
      const url = origin + prefix + (id ? id + '/' : '')
      assert.equal(eligible(url, '', 'yes'), true)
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
  globalThis.localStorage = {getItem: () => 'yes'}
  assert.equal(publicView({type:'event'}), null)
  assert.deepEqual(publicView({type:'pageview',url:origin+'/secret/', properties:{test:true}}),
    {type:'pageview',url:origin+'/en/miete/'})
  globalThis.localStorage = {getItem: () => 'no'}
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
