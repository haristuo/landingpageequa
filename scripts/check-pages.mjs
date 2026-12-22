import { appStoreUrl } from '../src/lib/iphone.js'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { pages } from '../src/pages.js'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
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
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'), url)
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
  assert.ok(title && !titles.has(title), id + ' title')
  assert.ok(description && !descriptions.has(description), id + ' description')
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
    const invitation = html.split('id="waitlist"')[1].split('</section>')[0]
    assert.equal(html.match(/class="pill iphone-download /g)?.length, 2)
    for (const section of [hero, invitation]) {
      assert.ok(section.includes('iphone-download'))
      if (appStoreUrl) {
        assert.equal(new URL(appStoreUrl).origin, 'https://apps.apple.com')
        assert.ok(section.includes('href="' + appStoreUrl + '"') && section.includes('Jetzt laden'))
      } else {
        assert.ok(section.includes('Bald für iPhone') && section.includes('Zum Start erinnern'))
        assert.ok(
          section.includes('aria-controls="signup-dialog"') &&
            section.includes('aria-haspopup="dialog"'),
        )
        assert.doesNotMatch(section, /Jetzt laden|apps\.apple\.com/)
      }
    }
    if (!appStoreUrl) {
      assert.equal(html.match(/id="signup-dialog"/g)?.length, 1)
      assert.ok(html.includes('id="signup-title"'))
      assert.ok(html.includes('type="email"') || html.includes('mailto:info@useequa.com?subject='))
    }
    assert.ok(html.includes('Nächste Karte') && html.includes('Vorherige Karte'))
    assert.ok(html.includes('Symbolfoto'))
  }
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
