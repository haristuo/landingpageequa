import { renderToStaticMarkup } from 'react-dom/server'
import { LanguageProvider } from './LanguageProvider'
import App from './App'

export function renderPage(path = '/') {
  return renderToStaticMarkup(
    <LanguageProvider path={path}>
      <App path={path} />
    </LanguageProvider>,
  )
}
