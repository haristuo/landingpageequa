import test from 'node:test'
import assert from 'node:assert/strict'
import { films } from '../src/films.js'
import { pages } from '../src/pages.js'
import { metadata, preview, structuredData } from '../src/lib/seo.js'
import { readCaptions } from './film-cues.mjs'
import { videoSitemap } from './video-sitemap.mjs'

test('Each short has two distinct watch pages pointing to one public film', () => {
  const map = videoSitemap()
  const urls = new Set()
  assert.equal(Object.keys(films).length, 4)
  for (const [id, f] of Object.entries(films)) {
    assert.ok(pages[f.story.calculator[0]])
    for (const lang of ['de', 'en']) {
      const i = Number(lang === 'en')
      const { url, description } = metadata(lang, id)
      const [page] = JSON.parse(structuredData(lang, id))['@graph']
      const movie = page.mainEntity
      assert.equal(movie['@type'], 'VideoObject')
      assert.equal(movie.thumbnailUrl, preview(lang, id).image)
      assert.equal(movie.name, f.story.film[i])
      assert.ok(movie.name.endsWith(f.accent[i]))
      assert.equal(movie.description, description)
      assert.equal(movie.duration, 'PT28S')
      assert.ok(Number.isFinite(Date.parse(movie.uploadDate)))
      assert.equal(movie.contentUrl, 'https://useequa.com' + f.base + '.mp4')
      const entry = map.split('<loc>' + url + '</loc>')[1].split('</url>')[0]
      for (const value of [movie.thumbnailUrl, movie.name, movie.contentUrl, description])
        assert.ok(entry.includes(value))
      urls.add(url)
    }
  }
  assert.equal(urls.size, 8)
  assert.equal(map.match(/<loc>/g).length, urls.size)
})

test('Bilingual transcripts have matching timestamps and fit the native player', () => {
  const cues = readCaptions()
  for (const { base } of Object.values(films)) {
    const times = lang => cues[base + '.' + lang + '.vtt'].map(([time]) => time)
    const stamps = times('de')
    assert.deepEqual(stamps, times('en'))
    assert.equal(stamps[0], 0)
    assert.ok(stamps.every((n,i) => n < 28 && (!i || n > stamps[i-1])))
  }
})
