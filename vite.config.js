import { readCaptions } from './scripts/film-cues.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.EQUA_CAPTIONS': JSON.stringify(readCaptions()) },
  build: {
    rolldownOptions: { input: ['index.html', 'konto/index.html'] },
  },
})
