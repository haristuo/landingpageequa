import { test } from 'node:test'
import assert from 'node:assert/strict'
import { storeListing } from '../src/lib/iphone.js'
import { categories, posts } from '../src/blog.js'
import { postBodies } from '../src/postBodies.js'
import { pagePath, route, structuredData } from '../src/lib/seo.js'
import { routeData } from './page-content.mjs'
import { pages } from '../src/pages.js'
import { existsSync } from 'node:fs'

test('Only public Apple listings can enable the download', () => {
  assert.equal(storeListing(''), '')
  for(const path of ['app/id123456789','de/app/equa/id123456789']) {
    const url = 'https://apps.apple.com/'+path
    assert.equal(storeListing(url),url)
  }
  for(const url of ['https://apps.apple.com/', 'http://apps.apple.com/app/id123456789', 'https://testflight.apple.com/join/test', 'https://apps.apple.com.example.org/app/id123456789']) {
    assert.throws(()=>storeListing(url))
  }
})
test('Blog category and post paths work in both languages',()=>{
  for (const lang of ['de','en']) {
    for(const id of [...Object.keys(categories),...Object.keys(postBodies)]) {
      for (const suffix of ['', 'index.html']) assert.deepEqual(route(pagePath(lang,id)+suffix),{id,lang})
      const [page]=JSON.parse(structuredData(lang,id))['@graph']
      if(categories[id]) assert.ok(page.mainEntity.itemListElement.length > 1)
      else assert.equal(page.mainEntity['@type'],'BlogPosting')
    }
  }
})
test('Blog artwork, article translations, calculators and per-page content',()=>{
  assert.equal(new Set(posts.map(p=>p.image)).size,posts.length)
  for(const {id,image,link,category} of posts){
    assert.ok(existsSync('public'+image))
    assert.ok(categories[category] && pages[link])
    assert.deepEqual(JSON.parse(routeData(id)).postBodies,{[id]:postBodies[id]})
    for(const [de,en] of postBodies[id]) assert.ok(de && en && de !== en)
  }
})

test('Article metadata follows the visible hierarchy, dates and comparison sources', () => {
  for (const post of posts) {
    for (const lang of ['de', 'en']) {
      const [page] = JSON.parse(structuredData(lang,post.id))['@graph']
      assert.deepEqual(page.breadcrumb.itemListElement.map(item => new URL(item.item).pathname),
        ['', 'blog', post.category, post.id].map(id => pagePath(lang,id)))
      assert.equal(page.mainEntity.datePublished,post.published)
      if (post.tag === 'vergleiche') {
        assert.ok(post.sources.length >= 2)
        for (const [url] of post.sources) assert.equal(new URL(url).protocol, 'https:')
        assert.deepEqual(page.mainEntity.citation,post.sources.map(([url])=>url))
        assert.ok(pages[post.more])
      }
    }
  }
})

test('All blog blocks have two complete translations and consistent table shapes', () => {
  assert.deepEqual(Object.keys(postBodies).sort(), posts.map(p=>p.id).sort())
  for(const {id,sources} of posts) {
    const blocks = postBodies[id]
    assert.equal(blocks.filter(row=>row[2]==='compare').length, sources ? 1 : 0)
    for (const [de,en,kind] of blocks) {
      if(kind !== 'compare' && kind !== 'table') continue
      assert.equal(de.length,en.length,id)
      for(const rows of [de,en]) {
        const [headers,...data] = rows
        assert.equal(new Set(data.map(row=>row[0])).size,data.length,id)
        for(const row of data) assert.equal(row.length,headers.length+Number(kind==='compare'),id)
      }
    }
  }
})
