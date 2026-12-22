import { pages } from '../src/pages.js'
import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'

// Render the same components for readers and crawlers before the browser app starts.
// The browser then mounts the interactive version with its saved language and state.
await build({
  publicDir: false,
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: 'node_modules/.equa-ssr',
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'page.mjs' } },
  },
})
const { renderPage } = await import('../node_modules/.equa-ssr/page.mjs')
const shell = await readFile('dist/index.html', 'utf8')
const slot = '<div id="root"></div>'
const body = renderPage()
if (
  !shell.includes(slot) ||
  !body.includes('id="how-it-works"') ||
  !body.includes('id="download"')
) {
  throw new Error('Missing Equa page content')
}
await writeFile(
  'dist/index.html',
  shell.replace(slot, () => '<div id="root">' + body + '</div>'),
)

const urls = ['https://useequa.com/']
for (const [id, [labels, , description]] of Object.entries(pages)) {
  const path = '/' + id + '/',
    url = new URL(path, urls[0]).href,
    title =
      id === 'equa-split'
        ? 'Equa Split – Kostenlose Rechner für Gruppen | UseEqua'
        : id === 'restaurant'
          ? 'Restaurantrechnung teilen mit Trinkgeld – Equa'
          : labels[0].includes('Equa')
            ? labels[0]
            : labels[0].replaceAll('&', '&amp;') + ' – Equa'
  const content = renderPage(path)
  if (!content.includes('<h1>')) throw Error(id)
  const html = shell
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
    .replaceAll(urls[0] + '"', url + '"')
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/((?:og:title|twitter:title)" content=")[^"]+/g, '$1' + title)
    .replace(/(description" content=")[^"]+/g, '$1' + description[0])
    .replace(slot, () => '<div id="root">' + content + '</div>')
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + 'index.html', html)
  urls.push(url)
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => '<url><loc>' + url + '</loc></url>').join('\n') +
    '\n</urlset>\n',
)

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
