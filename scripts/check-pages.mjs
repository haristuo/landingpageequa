import { translations } from '../src/i18n.js'
import { films } from '../src/films.js'
import { readCaptions } from './film-cues.mjs'
import { calculatorAnswers } from '../src/calculatorAnswers.js'
import { metadata, pagePath, preview, structuredData } from '../src/lib/seo.js'
import { guides } from '../src/guides.js'
import { appStoreUrl, googlePlayUrl, storeLinks } from '../src/lib/stores.js'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { library } from '../src/library.js'
import { pages, topics } from '../src/pages.js'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const legalPages = new Set(['impressum', 'datenschutz', 'app-datenschutz', 'nutzungsbedingungen'])
const legalNotice = await readFile('dist/impressum/index.html', 'utf8')
const provider = legalNotice.match(/<span data-nosnippet="">([^<]+)/)?.[1].trim()
assert.ok(provider, 'Missing provider name in legal notice')
const titles = new Set(),
  descriptions = new Set()
for (const id of ['', ...Object.keys(pages)]) {
  const path = id ? '/' + id + '/' : '/'
  const url = 'https://useequa.com' + path
  const html = await readFile('dist' + path + 'index.html', 'utf8')
  assert.ok(
    html.includes('rel="icon" type="image/png" sizes="192x192" href="/equa-favicon.png"'),
    url,
  )
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), url)
  assert.ok(html.includes('property="og:url" content="' + url + '"'), url)
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
  assert.ok(title && !titles.has(title), id + ' title')
  assert.ok(description && !descriptions.has(description), id + ' description')
  assert.doesNotMatch(description, /trag dich|zum iOS-Start anmelden/i)
  titles.add(title)
  descriptions.add(description)
  assert.ok(html.includes('href="https://www.instagram.com/use.equa/"'), id)
  if (!id) {
    const parts = [
      'class="cover"',
      'id="features"',
      'id="kino"',
      'id="how-it-works"',
      'id="testimonials"',
    ]
    const order = parts.map((anchor) => html.indexOf(anchor))
    assert.ok(order.every((pos, i) => pos !== -1 && (!i || pos > order[i - 1])))
    assert.ok(html.includes('src="/iphone-frame.svg"'))
    const cinema = html.split('id="kino"')[1].split('</section>')[0]
    assert.ok(cinema.includes('03-muenchen.webp'))
    for (const place of ['berlin', 'napoli', 'muenchen', 'koh-tao']) {
      assert.ok((await readFile('dist/filme/orte/' + place + '.webp')).length > 1000)
    }
    assert.doesNotMatch(cinema, /autoplay|src="[^"]+\.mp4"/i)
    for (const film of ['01-wg', '02-trattoria', '03-muenchen', '04-koh-tao']) {
      const file = 'dist/filme/' + film
      assert.ok((await readFile(file + '.webp')).length > 1000)
      for (const suffix of ['.mp4', '-mobile.mp4']) {
        const mp4 = await readFile(file + suffix)
        assert.equal(mp4.toString('ascii', 4, 8), 'ftyp')
        assert.ok(mp4.indexOf('moov') > 0 && mp4.indexOf('moov') < mp4.indexOf('mdat'))
      }
      for (const lang of ['de', 'en']) {
        const track = film + '.' + lang + '.vtt'
        assert.ok(cinema.includes(track))
        assert.match(await readFile('dist/filme/' + track, 'utf8'), /^WEBVTT/)
      }
    }
    const scene = html.split('id="how-it-works"')[1].split('</section>')[0]
    const diary = html.split('id="features"')[1].split('</section>')[0]
    assert.doesNotMatch(diary, /Jahreszeiten|Christkindlmarkt|WG-Einkauf|Koh Tao/)
    for (const label of [
      'Ein Tag in',
      'Neapel.',
      'Frühstück',
      'Bootstour',
      'Abendessen',
      'Aufteilen',
      'Bezahlt von',
    ]) {
      assert.ok(diary.includes(label), label)
    }
    assert.equal(diary.match(/class="person"/g)?.length, 4)
    assert.ok(scene.includes('Nina behält sie') && scene.includes('Auch zurück'))
    assert.doesNotMatch(scene, /<input|Bootstour/)
    const hero = html.split('class="cover"')[1].split('</section>')[0]
    const download = html.split('id="download"')[1].split('</section>')[0]
    assert.equal(html.match(/class="app-store-badge"/g)?.length, 2)
    assert.equal(html.match(/class="google-play-badge"/g)?.length, 2)
    for (const section of [hero, download]) {
      assert.ok(section.includes('src="/google-play/de.png"'))
      if (googlePlayUrl) assert.ok(section.includes('href="' + googlePlayUrl + '"'))
      else assert.doesNotMatch(section, /play\.google\.com/)

      assert.ok(section.includes('src="/app-store/de.svg"'))
      if (appStoreUrl) {
        assert.equal(new URL(appStoreUrl).origin, 'https://apps.apple.com')
        assert.ok(section.includes('href="' + appStoreUrl + '"'))
      } else {
        if (!storeLinks.length) assert.ok(section.includes('Bald verfügbar'))
        assert.doesNotMatch(section, /apps\.apple\.com|signup-dialog/)
      }
    }
    for (const language of ['de', 'en']) {
      const badge = await readFile('dist/app-store/' + language + '.svg', 'utf8')
      assert.match(badge, /Download_on_the_App_Store_Badge/)
    }
  }
  assert.doesNotMatch(html, /warteliste|waitlist|signup-dialog/i)
  assert.equal(html.match(/<h1>/g)?.length, 1)
  for (const target of Object.keys(pages))
    assert.ok(html.includes('href="/' + target + '/"'), target)
  if (html.includes('id="tool"')) assert.ok(html.includes('<strong>'), id)
}
const invitation = await readFile('dist/friend-qr/index.html', 'utf8')
assert.ok(invitation.includes('noindex,nofollow'))
assert.ok(invitation.includes('no-referrer'))
assert.ok(!sitemap.includes('friend-qr'))
assert.ok(!invitation.includes('equa://'))

const icon = await readFile('dist/equa-favicon.png')
assert.equal(icon.readUInt32BE(16), 192)
assert.equal(icon.readUInt32BE(20), 192)
assert.ok((await readFile('dist/favicon.ico')).length > 100)

const account = await readFile('dist/konto/index.html', 'utf8')
assert.ok(account.includes('noindex,nofollow') && account.includes('no-referrer'))
assert.ok(!sitemap.includes('/konto/') && !account.includes('localhost'))

// Both translations must work without JavaScript and point to each other.
for (const lang of ['de', 'en']) {
  const root = lang === 'de' ? '/' : '/en/'
  const map = lang === 'de' ? sitemap : await readFile('dist/sitemap-en.xml', 'utf8')
  const ids = ['', ...Object.keys(pages)]
  const seen = new Set(), copies = new Set()
  assert.equal(map.match(/<loc>/g).length, ids.length - legalPages.size)
  for (const id of ids) {
    const suffix = id ? id + '/' : ''
    const path = root + suffix
    const url = 'https://useequa.com' + path
    const html = await readFile('dist' + path + 'index.html', 'utf8')
    if (!id) {
      const feedback = html.split('id="testimonials"')[1].split('</section>')[0]
      const items = translations[lang].testimonials.items
      assert.equal(items.length, 3)
      assert.equal(feedback.match(/<blockquote>/g)?.length, items.length)
      assert.doesNotMatch(feedback, /<(?:img|svg|picture|button)\b|Symbolfoto|Illustrative photo/)
      for (const { name, role } of items) {
        assert.match(role, lang === 'de' ? /^Pilottester(in)?$/ : /^Pilot tester$/)
        assert.ok(feedback.includes(name) && feedback.includes(role), name)
      }
    }
    const legal = legalPages.has(id)
    assert.equal(html.match(/id="statistics"/g)?.length, 1, path)
    assert.ok(html.includes(translations[lang].privacy.settings), path)
    assert.doesNotMatch(html, /<script[^>]+_vercel\/insights/)
    assert.equal(map.includes('<loc>' + url + '</loc>'), !legal, url)
    assert.ok(html.includes('<html lang="' + lang + '">'), path)
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), path)
    assert.ok(html.includes('property="og:url" content="' + url + '"'), path)
    assert.equal(html.match(/<h1>/g)?.length, 1, path)
    if (id === 'datenschutz' || id === 'app-datenschutz') {
      const app = id === 'app-datenschutz'
      for (const anchor of ['gaeste', 'rechte', 'widerspruch', 'transfers', ...(app ? ['konto-loeschen','folgen','gastlinks','gruppenverlauf','meldungen','quiz','pro'] : ['statistik','konto'])]) {
        assert.equal(html.split('<h2 id="' + anchor + '">').length, 2, path + '#' + anchor)
      }
      assert.equal(html.match(/<h2 id="[^"]+">/g)?.length, app ? 20 : 13, path)
      assert.ok(html.includes('href="' + (lang === 'de' ? '/' : '/en/') + (app ? 'datenschutz/' : 'app-datenschutz/') + '"'), path)
      assert.ok(html.includes('Google Workspace'), path)
      assert.ok(!html.includes('united-domains'), path)
      if (app) assert.ok(html.includes('Google Drive'), path)
      if (app) assert.ok(html.includes('mailto:info@useequa.com?subject='), path)
    }
    if (id === 'nutzungsbedingungen') {
      assert.ok(html.includes('id="product-info"'), path)
      assert.ok(html.includes('https://apps.apple.com/account/subscriptions'), path)
      assert.ok(html.includes(pagePath(lang, 'app-datenschutz') + '#pro'), path)
      assert.ok(html.includes(lang === 'de' ? 'beendet das Abo nicht' : 'does not cancel your subscription'), path)
      assert.equal(html.match(/<h2 id="terms-/g)?.length, 4, path)
      assert.ok(html.includes('Version 1'), path)
      assert.ok(html.includes(lang === 'de' ? 'Equa überweist dabei kein Geld.' : 'Equa does not transfer money.'), path)
    }
    if (legal) {
      assert.ok(html.includes('<meta name="robots" content="noindex,follow"'), path)
      assert.ok(html.includes('<span data-nosnippet="">' + provider), path)
    } else {
      // Exclude only the privacy controls from snippets, never the public page.
      const controls = '<div class="privacy-controls" data-nosnippet="">'
      assert.ok(html.includes(controls), path)
      assert.doesNotMatch(html.replace(controls, ''), /noindex|nosnippet|nofollow" content/i)
    }
    assert.ok(!(legal ? html.split('</head>')[0] : html).includes(provider), path)
    const title = html.match(/<title>(.+?)<\/title>/)?.[1]
    assert.ok(title && !seen.has(title), path)
    seen.add(title)
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(description && !copies.has(description), path)
    copies.add(description)
    for (const link of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
      if (link[0].includes('hrefLang=') || html.slice(link.index,link.index+120).split('>')[0].includes('hrefLang=')) continue
      assert.equal(link[1].startsWith('/en/'), lang === 'en', path + ' -> ' + link[1])
    }
    for (const [code, prefix] of [['de', '/'], ['en', '/en/']]) {
      const target = prefix + suffix
      assert.ok(html.includes('hreflang="' + code + '" href="https://useequa.com' + target + '"'), path)
      if (code !== lang) assert.ok(html.includes('href="' + target + '" hrefLang="' + code + '"'), path)
    }
    for (const target of Object.keys(pages))
      assert.ok(html.includes('href="' + root + target + '/"'), path + ' -> ' + target)
    if (lang === 'en' && !id) {
      assert.ok((storeLinks.length || html.includes('Coming soon')) && html.includes('Breakfast'))
      assert.equal(html.match(/src="\/google-play\/en.png"/g)?.length, 2)
      assert.equal(html.match(/src="\/app-store\/en.svg"/g)?.length, 2)
    }
  }
}

const exampleResults = {
  'splitwise-alternative': ['Ben → Liv · ', 15],
  'tricount-alternative': ['Ada → Liv · ', 38],
  rechner: ['Ada → Liv · ', 40],
  reisen: ['Ben → Liv · ', 10],
  paare: ['Alex → Lou · ', 11.8],
  wg: ['Ada → Ben · ', 32],
  restaurant: ['', 216.48],
  miete: ['', 563.33],
}

// Search previews, the rendered answers and the language-specific graph must agree.
for (const lang of ['de', 'en']) {
  for (const id of ['', ...Object.keys(pages)]) {
    const { title, description, url } = metadata(lang, id)
    const html = await readFile('dist' + pagePath(lang, id) + 'index.html', 'utf8')
    const encoded = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
    for (const key of ['og', 'twitter']) {
      assert.ok(html.includes('"' + key + ':title" content="' + encoded(title) + '"'), url)
      assert.ok(html.includes('"' + key + ':description" content="' + encoded(description) + '"'), url)
    }
    const graph = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]
    assert.equal(graph, structuredData(lang, id), url)
    const [page] = JSON.parse(graph)['@graph']
    assert.equal(page.inLanguage, lang)
    assert.equal(page.url, url)
    if (id) {
      assert.equal(page.breadcrumb.itemListElement.at(-1).item, url)
      assert.ok(html.includes('<p class="body">' + encoded(description) + '</p>'), url)
    }
    if (page.mainEntity?.['@type'] === 'BlogPosting') {
      const article = page.mainEntity
      assert.ok(html.includes('property="og:type" content="article"'), url)
      assert.ok(html.includes('<time dateTime="' + article.datePublished + '"'), url)
      for (const citation of article.citation ?? []) assert.ok(html.includes('href="' + citation + '"'), url)
      assert.ok(html.includes('<h1>' + encoded(article.headline) + '</h1>'), url)
    }
    if (id === 'equa-split') assert.equal(page.mainEntity.itemListElement.length, topics.flatMap(([, ids]) => ids).length)
    if (exampleResults[id]) {
      const [transfer, amount] = exampleResults[id]
      const formatted = new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
        style: 'currency', currency: 'EUR',
      }).format(amount)
      const bill = html.split('<aside class="bill" tabindex="-1">')[1]?.split('</aside>')[0]
      assert.ok(bill?.includes(transfer + formatted), url + ' expected ' + transfer + formatted)
    }
    const item = guides[id] ?? calculatorAnswers[id] ?? library[id]
    if (item) {
      for (const answer of [item, item.followUp]) {
        const l = Number(lang === 'en')
        assert.ok(html.includes(encoded(answer.question[l])), url)
        assert.ok(html.includes(encoded(answer.answer[l])), url)
      }
    }
  }
}

// Cross-page links must land on an existing calculator or a specific help answer.
for (const lang of ['de', 'en']) {
  const root = pagePath(lang, '')
  const help = await readFile('dist' + root + 'hilfe/index.html', 'utf8')
  for (const id of ['restaurant', 'splitwise-alternative', 'tricount-alternative']) {
    const html = await readFile('dist' + pagePath(lang, id) + 'index.html', 'utf8')
    for (const anchor of ['rounding', id === 'restaurant' ? 'items' : 'guests']) {
      assert.ok(html.includes('href="' + root + 'hilfe/#' + anchor + '"'), id)
      assert.ok(help.includes('<details id="' + anchor + '"'), anchor)
    }
  }
}

const captions = readCaptions()
const videoMap = await readFile('dist/sitemap-video.xml', 'utf8')
assert.equal(videoMap.match(/<video:video>/g).length, Object.keys(films).length * 2)
assert.ok((await readFile('dist/robots.txt','utf8')).includes('Sitemap: https://useequa.com/sitemap-video.xml'))
// Every public social preview and press download must be present in the build.
for (const lang of ['de', 'en']) {
  for (const id of ['', ...Object.keys(pages)]) {
    const html = await readFile('dist' + pagePath(lang,id) + 'index.html', 'utf8')
    const { image, alt } = preview(lang,id)
    for (const network of ['twitter', 'og']) {
      assert.ok(html.includes('"' + network + ':image" content="' + image + '"'))
      assert.ok(html.includes('"' + network + ':image:alt" content="' + alt + '"'))
    }
    if (films[id]) {
      const { base, story } = films[id]
      const { url } = metadata(lang, id)
      const video = html.match(/<video [^>]+>[\s\S]*?<\/video>/g)
      assert.equal(video?.length, 1, url)
      assert.doesNotMatch(video[0], /autoplay|hidden/)
      assert.ok(video[0].includes('preload="none"') && video[0].includes('poster="' + base + '.webp"'))
      assert.ok(video[0].includes(base + '.mp4') && video[0].includes(base + '-mobile.mp4'))
      for (const code of ['de','en']) assert.ok(video[0].includes(base + '.' + code + '.vtt'))
      for (const [,text] of captions[base + '.' + lang + '.vtt']) assert.ok(html.includes(text), text)
      assert.ok(html.includes('href="' + pagePath(lang, story.calculator[0]) + '#tool"'))
      assert.ok(videoMap.includes('<loc>' + url + '</loc>'))
      assert.ok(html.includes('property="og:image:type" content="image/webp"'))
      const poster = await readFile('dist' + base + '.webp')
      assert.equal(poster.toString('ascii', 8, 12), 'WEBP')
      assert.equal(poster.readUInt16LE(26) & 0x3fff, 1920)
      assert.equal(poster.readUInt16LE(28) & 0x3fff, 1080)
      continue
    }
    const png = await readFile('dist' + new URL(image).pathname)
    assert.equal(png.readUInt32BE(16),1200)
    assert.equal(png.readUInt32BE(20),630)
    if (id === 'presse') {
      const downloads = [...html.matchAll(/href="https:\/\/useequa.com(\/media\/[^"]+)" download/g)]
      assert.equal(downloads.length, 7)
      const [press] = JSON.parse(structuredData(lang, id))['@graph']
      for (const dataset of press.mainEntity) {
        assert.ok(html.includes('id="' + new URL(dataset.url).hash.slice(1) + '"'))
        for (const asset of [dataset.image, dataset.distribution.contentUrl]) {
          assert.ok(html.includes('href="' + asset + '" download'))
        }
      }
      for (const [, path] of downloads) assert.ok((await readFile('dist'+path)).length > 1000)
    }
  }
}

// Check real built assets and both media variants, including preloads
// that are referenced only from the static HTML.
for (const lang of ['de', 'en']) {
  for (const id of ['', ...Object.keys(pages)]) {
    const path = pagePath(lang, id)
    const html = await readFile('dist' + path + 'index.html', 'utf8')
    const data = html.match(/<script type="application\/json" id="equa-content">(.+?)<\/script>/)?.[1]
    assert.ok(data && JSON.parse(data), path)
    const hints = [...html.matchAll(/<link rel="preload" as="(font|image)" [^>]*href="([^"]+)"[^>]*>/g)]
    const main = hints.filter(([tag]) => tag.includes('fetchpriority="high"'))
    assert.equal(hints.filter(([,type]) => type === 'font').length, 2)
    if (films[id] || id === 'pro' || id === 'blog' || id.startsWith('blog/')) assert.equal(main.length, 1, path)
    else if (!html.includes('class="mast plain"')) {
      assert.equal(main.length, 2, path)
      assert.ok(main[0][0].includes('max-width:') && main[1][0].includes('width >'), path)
    }
    for (const [, , src] of hints) assert.ok((await readFile('dist' + src)).length, src)
  }
}

for (const lang of ['de', 'en']) {
  for (const suffix of ['', 'blog/quizduell/']) {
    const file = 'dist' + pagePath(lang, '') + suffix + 'index.html'
    const html = await readFile(file, 'utf8')
    assert.ok(html.includes(lang === 'de' ? 'um Punkte' : 'for points'), file)
    assert.doesNotMatch(html, /geht der Kaffee auf sie|it’s on her|waive your|würde dir die 4/i, file)
  }
}
