import { incomeCSV } from './income-cases.mjs'
import sharp from 'sharp'
import { blogPages, posts } from '../src/blog.js'
import { routeData } from './page-content.mjs'
import { readdir } from 'node:fs/promises'
import { videoSitemap } from './video-sitemap.mjs'
import { films } from '../src/films.js'
import { asCSV } from './rental-cases.mjs'
import { metadata, origin, pagePath, preview, structuredData } from '../src/lib/seo.js'
import { pages } from '../src/pages.js'
import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'

// Each story gets its own link preview, including in messaging apps that only support PNG.
await mkdir('dist/media/journal', { recursive: true })
for (const { slug, image, sources } of [...posts, { slug: 'pro', image: '/journal/pro.webp' }]) {
  const scanner = slug === 'belegscanner'
  const card = sharp(scanner ? 'public/journal/scanner.webp' : 'public' + image).resize(1200, 630)
  // The black signet needs a neutral surface in dark messaging clients.
  if (sources) card.flatten({background:'#fafaf6'})
  if (scanner) {
    const receipt = await sharp('public' + image).resize({ height: 560 }).rotate(-5, { background: 'transparent' }).png().toBuffer()
    card.composite([{ input: receipt }])
  }
  await card.png({ palette: true }).toFile('dist/media/journal/' + slug + '.png')
}

// Render the same components for readers and crawlers before the browser app starts.
// The browser then mounts the interactive version with its saved language and state.
await build({
  build: {
    copyPublicDir: false,
    ssr: 'src/entry-server.jsx',
    outDir: 'node_modules/.equa-ssr',
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'page.mjs' } },
  },
})
const { renderPage } = await import('../node_modules/.equa-ssr/page.mjs')
const assets = await readdir('dist/assets')
const fonts = ['dm-sans-latin-wght-', 'instrument-serif-latin-400-italic-'].map(prefix => {
  const file = assets.find(name => name.startsWith(prefix) && name.endsWith('.woff2'))
  if (!file) throw Error(prefix)
  return '<link rel="preload" as="font" href="/assets/' + file + '" type="font/woff2" crossorigin />'
})
const shell = (await readFile('dist/index.html', 'utf8'))
  .replace('<title>', fonts.join('\n    ') + '\n    <title>')
const slot = '<div id="root"></div>'
const schema = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
if (!shell.includes(slot)) throw Error('Missing root element')

// CSS backgrounds would otherwise be discovered only after the stylesheet.
// The two media queries are exclusive, so a phone never preloads the desktop image.
function visualHints(content, film, id) {
  const hint = (src, media = '') =>
    '<link rel="preload" as="image" fetchpriority="high" href="' + src + '"' +
    (media ? ' media="' + media + '"' : '') + ' />'
  if (Object.hasOwn(blogPages, id)) {
    const lead = posts.find(p => p.id === id || p.category === id) || posts[0]
    return hint(lead.image)
  }
  if (id === 'pro') return hint('/journal/receipt.webp')
  if (film) return hint(film.base + '.webp')
  const cover = content.match(/class="mast (\w+)"/)?.[1]
  const assets = {
    coastal: ['responsive/riviera.webp', 'riviera.webp'],
    dining: ['dinner-small.webp', 'dinner.webp'],
    sea: ['responsive/segelboot.webp', 'segelboot.webp'],
  }
  const sources = id ? assets[cover] : ['adria-mobile.webp', 'adria.webp']
  if (!sources) return ''
  const width = id ? 820 : 760
  return hint('/' + sources[0], '(max-width: ' + width + 'px)') + '\n    ' +
    hint('/' + sources[1], '(width > ' + width + 'px)')
}

for (const lang of ['de', 'en']) {
  await writeFile('dist/media/einkommen-' + lang + '.csv', incomeCSV(lang))
  await writeFile('dist/media/ferienhaus-' + lang + '.csv', asCSV(lang))
  const urls = []
  for (const id of ['', ...Object.keys(pages)]) {
    const path = pagePath(lang, id)
    const { url, title, description } = metadata(lang, id)
    const { image, alt } = preview(lang, id)
    const alternates = ['de', 'en'].map(code =>
      '<link rel="alternate" hreflang="' + code + '" href="' + origin + pagePath(code, id) + '" />'
    ).join('\n    ')
    const content = renderPage(path)
    if (!content.includes('<h1>')) throw Error(path)
    const film = films[id]
    const article = posts.find(post => post.id === id)
    const template = article ? shell.replace('property="og:type" content="website"', 'property="og:type" content="article"')
      .replace('</head>', '<meta property="article:published_time" content="' + article.published + '" />\n  </head>')
      : !film ? shell : shell
      .replace('property="og:type" content="website"', 'property="og:type" content="video.other"')
      .replace('property="og:image:type" content="image/png"', 'property="og:image:type" content="image/webp"')
      .replace('property="og:image:width" content="1200"', 'property="og:image:width" content="1920"')
      .replace('property="og:image:height" content="630"', 'property="og:image:height" content="1080"')
      .replace('</head>', '<meta property="og:video" content="' + origin + film.base + '.mp4" />\n    <meta property="og:video:type" content="video/mp4" />\n  </head>')
    // Legal disclosures stay accessible from the footer and crawlable for noindex.
    const legal = ['impressum','datenschutz','app-datenschutz', 'nutzungsbedingungen'].includes(id)
    const html = template
      .replace('</head>', legal ? '<meta name="robots" content="noindex,follow" />\n  </head>' : '</head>')
      .replace('<title>', () => visualHints(content, film, id) + '\n    <title>')
      .replace('<html lang="de">', '<html lang="' + lang + '">')
      .replace(schema, () => '<script type="application/ld+json">' + structuredData(lang, id) + '</script>')
      .replace(/<link rel="canonical" [^>]+>/, () =>
        '<link rel="canonical" href="' + url + '" />\n    ' + alternates)
      .replace(/(property="og:url" content=")[^"]+/, '$1' + url)
      .replace(/((?:og|twitter):image" content=")[^"]+/g, (_, key) => key + image)
      .replace(/((?:og|twitter):image:alt" content=")[^"]+/g, (_, key) => key + escape(alt))
      .replace(/<title>.*?<\/title>/, () => '<title>' + escape(title) + '</title>')
      .replace(/((?:og:title|twitter:title)" content=")[^"]+/g, (_, key) => key + escape(title))
      .replace(/(description" content=")[^"]+/g, (_, key) => key + escape(description))
      .replace(slot, () => '<div id="root">' + content + '</div>\n    <script type="application/json" id="equa-content">' + routeData(id) + '</script>')
    await mkdir('dist' + path, { recursive: true })
    await writeFile('dist' + path + 'index.html', html)
    if (!legal) urls.push(url)
  }
  await writeFile(
    lang === 'de' ? 'dist/sitemap.xml' : 'dist/sitemap-en.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map(url => '<url><loc>' + url + '</loc></url>').join('\n') +
      '\n</urlset>\n',
  )
}

await writeFile('dist/sitemap-video.xml', videoSitemap())

// A private invitation has no sitemap entry, public profile data or indexable URL.
const invite = shell
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  .replace(/<title>.*?<\/title>/, '<title>Freundschaftsanfrage – Equa</title>')
  .replace(/<meta (property="og:|name="twitter:).*?\/>/g, '')
  .replace(
    /<meta name="description".*?\/>/,
    '<meta name="robots" content="noindex,nofollow" /><meta name="referrer" content="no-referrer" />',
  )
  .replace(
    'rel="canonical" href="https://useequa.com/"',
    'rel="canonical" href="https://useequa.com/friend-qr/"',
  )
  .replace(slot, () => '<div id="root">' + renderPage('/friend-qr/') + '</div>')
await mkdir('dist/friend-qr', { recursive: true })
await writeFile('dist/friend-qr/index.html', invite)
