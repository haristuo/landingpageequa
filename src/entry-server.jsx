import { renderToString } from 'react-dom/server'
import { LanguageProvider } from './LanguageProvider'
import App from './App'

export function renderPage(path = '/') {
  return renderToString(
    <LanguageProvider path={path}>
      <App path={path} />
    </LanguageProvider>,
  )
}
