import { useEffect, useSyncExternalStore } from 'react'
import { useLang } from '../LanguageContext'
import { allowed, preferenceKey, preference, publicView } from '../lib/statistics'
import './statistics.css'

function subscribe(change) {
  window.addEventListener('storage', change)
  window.addEventListener('equa-preference', change)
  return () => {
    window.removeEventListener('storage', change)
    window.removeEventListener('equa-preference', change)
  }
}

function choose(value) {
  try {
    localStorage.setItem(preferenceKey, value)
    window.dispatchEvent(new Event('equa-preference'))
  } catch { /* Remain opted out. */ }
}

let previous = ''
export function Statistics() {
  const { lang, root } = useLang()
  const de = lang === 'de'
  const choice = useSyncExternalStore(subscribe, preference, () => '')
  useEffect(() => {
    if (choice !== 'yes' || !allowed()) return
    let current = true
    import('@vercel/analytics').then(({ inject, pageview }) => {
      if (!current || !allowed() || previous === location.pathname) return
      inject({ disableAutoTrack: true, beforeSend: publicView })
      previous = location.pathname
      pageview({ path: previous })
    }).catch(() => { /* Keep the site usable if analytics is blocked. */ })
    return () => { current = false }
  }, [choice, lang])
  return (
    <aside id="statistics" className="statistics" aria-label={de ? 'Optionale Statistik' : 'Optional analytics'}>
      {choice ? (
        <>
          <span>{de ? (choice === 'yes' ? 'Statistik an' : 'Statistik aus') :
            (choice === 'yes' ? 'Analytics on' : 'Analytics off')}</span>
          <button onClick={() => choose(choice === 'yes' ? 'no' : '')}>
            {de ? (choice === 'yes' ? 'Widerrufen' : 'Ändern') : (choice === 'yes' ? 'Withdraw' : 'Change')}
          </button>
        </>
      ) : (
        <>
          <p>
            {de ? 'Dürfen wir Besuche und Rechneraktionen mit Vercel und Supabase zählen? Eingaben bleiben privat. ' :
              'May we count visits and calculator actions with Vercel and Supabase? Your inputs stay private. '}
            <a href={root + 'datenschutz/#statistik'}>{de ? 'Details' : 'Learn more'}</a>
          </p>
          <div>
            <button onClick={() => choose('no')}>{de ? 'Ablehnen' : 'Decline'}</button>
            <button onClick={() => choose('yes')}>{de ? 'Zulassen' : 'Allow'}</button>
          </div>
        </>
      )}
    </aside>
  )
}
