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

let sessionChoice = ''
function currentChoice() {
  return sessionChoice || preference()
}

function choose(value) {
  try {
    localStorage.setItem(preferenceKey, value)
    sessionChoice = ''
  } catch {
    // If storage is blocked, dismiss the prompt but never enable analytics.
    sessionChoice = value ? 'no' : ''
  }
  window.dispatchEvent(new Event('equa-preference'))
}

let previous = ''
export function Statistics() {
  const { lang, root } = useLang()
  const de = lang === 'de'
  const choice = useSyncExternalStore(subscribe, currentChoice, () => null)
  useEffect(() => {
    if (choice !== 'yes' || !allowed()) return
    let current = true
    import('@vercel/analytics')
      .then(({ inject, pageview }) => {
        if (!current || !allowed() || previous === location.pathname) return
        inject({ disableAutoTrack: true, beforeSend: publicView })
        previous = location.pathname
        pageview({ path: previous })
      })
      .catch(() => {
        /* Keep the site usable if analytics is blocked. */
      })
    return () => {
      current = false
    }
  }, [choice, lang])
  return (
    <aside
      id="statistics"
      className={choice === '' ? 'statistics statistics-prompt' : 'statistics'}
      aria-label={de ? 'Optionale Statistik' : 'Optional analytics'}
    >
      {choice ? (
        <>
          <span>
            {de
              ? choice === 'yes'
                ? 'Statistik an'
                : 'Statistik aus'
              : choice === 'yes'
                ? 'Analytics on'
                : 'Analytics off'}
          </span>
          <button onClick={() => choose(choice === 'yes' ? 'no' : '')}>
            {de
              ? choice === 'yes'
                ? 'Widerrufen'
                : 'Ändern'
              : choice === 'yes'
                ? 'Withdraw'
                : 'Change'}
          </button>
        </>
      ) : (
        <>
          <p>
            <strong>{de ? 'Statistik ohne Cookies' : 'Cookie-free analytics'}</strong>
            {de
              ? 'Dürfen wir zählen, wie oft ihr die Website und die Rechner nutzt? '
              : 'May we count visits to this site and use of our calculators? '}
            <a href={root + 'datenschutz/#statistik'} target="_blank" rel="noreferrer">
              Details
            </a>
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
