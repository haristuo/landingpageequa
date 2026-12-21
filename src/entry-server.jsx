import { renderToStaticMarkup } from 'react-dom/server'
import { LanguageProvider } from './LanguageProvider'
import App from './App'

export function renderPage() {
  return renderToStaticMarkup(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  )
}
