import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'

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
if (!shell.includes(slot) || !body.includes('id="how-it-works"') || !body.includes('id="waitlist"')) {
  throw new Error('Missing Equa page content')
}
await writeFile('dist/index.html', shell.replace(slot, () => '<div id="root">' + body + '</div>'))
