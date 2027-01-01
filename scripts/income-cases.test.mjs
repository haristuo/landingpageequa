import { test } from 'node:test'
import assert from 'node:assert/strict'
import { incomeCases, incomeCSV } from './income-cases.mjs'
import { calculate } from '../src/special.js'
import { metadata, preview, structuredData } from '../src/lib/seo.js'
import { topics } from '../src/pages.js'

test('Monthly rent examples agree with the calculator and never change the total', () => {
  const rows = incomeCases()
  assert.equal(rows.length, 25)
  assert.equal(new Set(rows.map(r => r.slice(0, 3).join('/'))).size, 25)
  for (const [a,b,rent,half,first,second,da,db,ya,yb] of rows) {
    const split = calculate('kosten-nach-einkommen', {
      values: { total: String(rent) }, people: [a, b].map(value => ({ value: String(value) })),
    })
    assert.equal(a+b, 4000)
    assert.deepEqual(split.costs, [first*100, second*100])
    assert.equal(first+second, rent)
    assert.equal(half*2, rent)
    assert.equal(da, first-half)
    assert.equal(db, second-half)
    assert.equal(ya, da*12)
    assert.equal(yb, db*12)
    assert.equal(ya+yb, 0)
  }
})

for (const lang of ['de', 'en']) {
  test(lang + ' press sources have distinct anchors, matching downloads and a reproducible example', () => {
    const [press] = JSON.parse(structuredData(lang, 'presse'))['@graph']
    const csv = incomeCSV(lang).trim().split('\r\n')
    assert.equal(csv.length, 26)
    assert.ok(csv.includes([2400,1600,1500,750,900,600,150,-150,1800,-1800].join(lang === 'de' ? ';' : ',')))
    assert.deepEqual(press.mainEntity.map(d => d.url), [press.url+'#material',press.url+'#einkommen'])
    for (const d of press.mainEntity) {
      assert.equal(d['@type'], 'Dataset')
      assert.equal(d.inLanguage, lang)
      assert.ok(d.distribution.contentUrl.endsWith('-'+lang+'.csv'))
    }
    assert.equal(press.mainEntity[1].image, preview(lang, 'kosten-nach-einkommen').image)
  })
  test(lang + ' web calculators have distinct public application identities', () => {
    const ids = topics.flatMap(([,keys]) => keys)
    for (const id of ids) {
      const [page] = JSON.parse(structuredData(lang,id))['@graph']
      assert.equal(page.mainEntity['@type'], 'WebApplication')
      assert.equal(page.mainEntity.url, metadata(lang,id).url+'#tool')
      assert.equal(page.mainEntity.isAccessibleForFree, true)
      assert.equal(page.mainEntity.inLanguage, lang)
      assert.equal(page.mainEntity.publisher.name, 'Equa')
    }
    assert.equal(JSON.parse(structuredData(lang,''))['@graph'][0].about['@type'], 'MobileApplication')
  })
}
