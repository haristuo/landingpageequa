import { useState } from 'react'
import { translations } from './i18n'
import { LanguageContext } from './LanguageContext'
import { languageRoot, metadata, pagePath, route } from './lib/seo'

function switchPublicPage(lang, id) {
  // Keep the open calculator, its unsaved inputs and the current section intact.
  const path = pagePath(lang, id)
  window.history.replaceState(window.history.state, '', path + location.search + location.hash)
  const { url, title, description } = metadata(lang, id)
  document.title = title
  document.querySelector('link[rel="canonical"]').href = url
  for (const tag of document.querySelectorAll('meta[property], meta[name]')) {
    const key = tag.getAttribute('property') || tag.name
    if (key === 'og:url') tag.content = url
    if (/^(og|twitter):title$/.test(key)) tag.content = title
    if (/^((og|twitter):)?description$/.test(key)) tag.content = description
  }
  const script = document.querySelector('script[type="application/ld+json"]')
  if (!id && script) {
    const data = JSON.parse(script.textContent)
    data.description = description
    data.about.description = lang === 'de'
      ? 'Equa für iPhone ist in Entwicklung.'
      : 'Equa for iPhone is in development.'
    script.textContent = JSON.stringify(data)
  }
}

export function LanguageProvider({ children, path = window.location.pathname }) {
  const { lang: initial, id } = route(path)
  const privateLink = id === 'friend-qr'
  const [lang, setLang] = useState(() => {
    if (!privateLink || typeof window === 'undefined') return initial
    try {
      const stored = localStorage.getItem('equa-lang')
      if (stored === 'en' || stored === 'de') return stored
    } catch { /* Storage is optional. */ }
    return navigator.language.startsWith('de') ? 'de' : 'en'
  })
  const next = lang === 'de' ? 'en' : 'de'
  function toggleLang(event) {
    if (!privateLink) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      switchPublicPage(next, id)
    }
    try { localStorage.setItem('equa-lang', next) } catch { /* Private browsing. */ }
    setLang(next)
  }
  return (
    <LanguageContext.Provider value={{
      lang, t: translations[lang], toggleLang, root: languageRoot(lang),
      alternate: privateLink ? null : pagePath(next, id),
    }}>
      {children}
    </LanguageContext.Provider>
  )
}
