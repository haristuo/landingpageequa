import test from 'node:test'
import assert from 'node:assert/strict'
import { pages, topics } from '../src/pages.js'
import { stories } from '../src/seasons.js'
import { metadata } from '../src/lib/seo.js'

test('Navigation distinguishes the calculator directory from individual tools', () => {
  for (const language of [0, 1]) {
    const ids = ['equa-split', ...topics.flatMap(([, routes]) => routes)]
    const labels = ids.map(id => pages[id][0][language].toLowerCase())
    assert.equal(new Set(labels).size, ids.length)
  }
})

test('Directory count and cinema destinations match the available calculators', () => {
  const calculators = new Set(topics.flatMap(([, ids]) => ids))
  for (const lang of ['de', 'en']) {
    const { title, description } = metadata(lang, 'equa-split')
    assert.ok([title, description].every(text => text.includes(String(calculators.size))))
  }
  for (const { calculator: [id, de, en] } of stories) {
    assert.ok(calculators.has(id) && de && en)
  }
})
