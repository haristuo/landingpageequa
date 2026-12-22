import '@fontsource-variable/dm-sans'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './LanguageProvider'
import './mobile.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
)
// Private invitations are determined by a URL fragment unavailable to the server.
if (root.hasChildNodes() && document.getElementById('equa-content')) hydrateRoot(root, app)
else createRoot(root).render(app)
