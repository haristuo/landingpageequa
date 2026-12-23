import { pageContentPlugin } from './scripts/page-content.mjs'
import { readCaptions } from './scripts/film-cues.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command, isSsrBuild }) => ({
  plugins: [react(), !isSsrBuild && pageContentPlugin()],
  define: {
    'import.meta.env.EQUA_CAPTIONS': command === 'build' && !isSsrBuild
      ? "(JSON.parse(document.getElementById('equa-content').textContent).captions)"
      : JSON.stringify(readCaptions()),
  },
  build: {
    rolldownOptions: { input: ['index.html', 'konto/index.html', 'abrechnung/index.html'] },
  },
}))
