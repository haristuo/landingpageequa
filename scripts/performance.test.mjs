import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pages } from '../src/pages.js'
import { articles } from '../src/articles.js'
import { guides } from '../src/guides.js'
import { comparisons } from '../src/comparisons.js'
import { newCalculators } from '../src/newCalculators.js'
import { calculatorAnswers } from '../src/calculatorAnswers.js'
import { navigationIndex, routeData } from './page-content.mjs'

test('Hydration data retains the active bilingual example without other pages’ content', () => {
  const sources = { articles, guides, comparisons, newCalculators, calculatorAnswers }
  for (const id of ['', ...Object.keys(pages)]) {
    const data = routeData(id)
    assert.ok(!data.includes('<'))
    const payload = JSON.parse(data)
    for (const [collection, entries] of Object.entries(sources)) {
      const current = payload[collection]
      if (!entries[id]) assert.equal(current, undefined)
      else assert.deepEqual(current, { [id]: entries[id] })
    }
    assert.equal(Object.keys(payload.captions ?? {}).length, id.startsWith('film-') ? 2 : 0)
  }
  assert.equal(routeData('friend-qr'), '{}')
})

test('All directory labels and calculator types survive content splitting', () => {
  for (const entries of [articles, guides, comparisons, newCalculators, calculatorAnswers]) {
    const index = navigationIndex(entries)
    assert.deepEqual(Object.keys(index), Object.keys(entries))
    for (const [id, entry] of Object.entries(entries)) {
      assert.deepEqual(index[id].page?.[0], entry.page?.[0])
      assert.equal(index[id].kind, entry.kind)
      assert.ok(!('answer' in index[id]) && !('items' in index[id]))
    }
  }
})
