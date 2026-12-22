import test from 'node:test'
import assert from 'node:assert/strict'
import { calculate, models, initialSplit } from '../src/special.js'
import { library, furtherReading, sources } from '../src/library.js'
import { pages, topics } from '../src/pages.js'
import { structuredData } from '../src/lib/seo.js'
const cases = {
  'kosten-nach-einkommen': [90000, 60000],
  'kosten-nach-anteilen': [7000, 7000, 3500],
  'kosten-prozentual-teilen': [12250, 7350, 4900],
  personennaechte: [14400, 14400, 7200],
  fahrtkostenrechner: [2000, 2000, 2000],
  trinkgeldrechner: [3117, 3117, 3116],
  'pfand-rechner': [400, 400, 400, 700],
  reisekasse: [7500, 7500, 7500],
}
function split(id, inputs = {}, values) {
  const state = initialSplit(id)
  Object.assign(state.values, inputs)
  if (values) state.people = values.map((value) => ({ value }))
  return calculate(id, state)
}
for (const [id, expected] of Object.entries(cases))
  test(id + ' balances its example and rejects incomplete amounts', () => {
    const result = split(id)
    assert.deepEqual(result.costs, expected)
    assert.equal(
      result.total,
      expected.reduce((a, b) => a + b),
    )
    assert.equal(calculate(id, initialSplit(id, true)), null)
    for (const field of Object.keys(models[id].values))
      for (const input of ['', '-1', 'NaN', '1.2.3', '1e3'])
        assert.equal(split(id, { [field]: input }), null)
  })
test('Income and percentage shares handle zero, partial cents and unequal weights', () => {
  assert.deepEqual(
    split('kosten-nach-einkommen', { total: '123,45' }, ['0', '900']).costs,
    [0, 12345],
  )
  assert.equal(split('kosten-nach-einkommen', {}, ['0', '0']), null)
  for (const invalid of [
    ['10', '20'],
    ['60', '50'],
    ['20', '', '80'],
  ])
    assert.equal(split('kosten-prozentual-teilen', {}, invalid), null)
  assert.deepEqual(
    split('kosten-prozentual-teilen', { total: '10' }, ['33,33', '33.33', '33.34']).costs,
    [333, 333, 334],
  )
  assert.deepEqual(
    split('kosten-nach-anteilen', { total: '10' }, ['1', '1', '1']).costs,
    [334, 333, 333],
  )
  assert.deepEqual(split('kosten-nach-anteilen', {}, ['1', '1', '0.5']).costs, [7000, 7000, 3500])
})
test('Only whole guest nights and retained cups count', () => {
  assert.equal(split('personennaechte').nights, 5)
  assert.equal(split('personennaechte', {}, ['1', '1.5']), null)
  assert.equal(split('pfand-rechner').refund, 900)
  assert.equal(split('pfand-rechner', {}, ['2', '3']), null)
  assert.deepEqual(split('pfand-rechner', { bill: '0' }, ['0', '0']), {
    costs: [0, 0],
    total: 0,
    refund: 1200,
  })
})
test('Tips, fuel prices and fund contributions retain cent precision', () => {
  assert.equal(split('fahrtkostenrechner', { price: '1,799' }).fuel, 4677)
  assert.equal(split('trinkgeldrechner', { rate: '100.01' }), null)
  assert.equal(split('trinkgeldrechner', { bill: '0.05' }).tip, 1)
  assert.deepEqual(split('reisekasse').balance, [2500, 500, -1500])
  assert.equal(split('reisekasse', { spent: '260' }).left, -2000)
  for (let n = 2; n <= 30; n++) {
    const vals = Array.from({ length: n }, (_, i) => String(i * 17))
    const result = split('reisekasse', { spent: '221,27' }, vals)
    assert.equal(
      result.balance.reduce((a, b) => a + b),
      result.left,
    )
    for (const id of ['kosten-nach-anteilen', 'kosten-nach-einkommen', 'personennaechte']) {
      const { costs, total } = split(id, { total: '4212.23' }, vals)
      assert.equal(
        costs.reduce((a, b) => a + b),
        total,
      )
      assert.equal(costs[0], 0)
    }
  }
})
test('New resources have valid language pairs, related links, sources and graph types', () => {
  const tools = topics.flatMap(([, ids]) => ids)
  assert.equal(new Set(tools).size, tools.length)
  for (const [id, entry] of Object.entries(library)) {
    assert.ok(pages[id])
    for (const to of entry.related) assert.ok(pages[to] && to !== id, to)
    if (entry.kind === 'tool') {
      assert.ok(tools.includes(id) && models[id] && cases[id])
    } else {
      assert.ok(tools.includes(entry.related[0]) || entry.related[0] === 'equa-split')
      for (const lang of ['de', 'en']) {
        const article = JSON.parse(structuredData(lang, id))['@graph'][0].mainEntity
        assert.equal(article['@type'], 'Article')
        assert.equal(article.inLanguage, lang)
        if (entry.kind === 'comparison') {
          assert.ok(entry.sources.length > 0 && entry.sources.every((key) => sources[key]))
          assert.equal(article.citation.length, entry.sources.length)
        }
      }
    }
  }
  for (const [from, ids] of Object.entries(furtherReading))
    assert.ok(pages[from] && ids.every((id) => library[id]))
})
