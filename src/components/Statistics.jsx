import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Download, SlidersHorizontal, X } from 'lucide-react'
import { useLang } from '../LanguageContext'
import { allowed, publicView } from '../lib/statistics'
import { records, saveChoice, snapshot, subscribe } from '../lib/consent'
import './statistics.css'

let previous = ''
function usePageViews(enabled, lang) {
  useEffect(() => {
    if (!enabled || !allowed('visits')) return
    let current = true
    import('@vercel/analytics')
      .then(({ inject, pageview }) => {
        if (!current || !allowed('visits') || previous === location.pathname) return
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
  }, [enabled, lang])
}

function PrivacyHeading({ id, labels }) {
  return (
    <h2 id={id}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 2c2 2 5 3 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5c3 0 6-1 8-3Z" />
        <path d="m8.6 12 2.2 2.2 4.8-5" />
      </svg>
      {labels.prefix} <em>{labels.title}</em>
    </h2>
  )
}

export function Statistics({ quiet = false }) {
  const { lang, root, t } = useLang()
  const labels = t.privacy
  const raw = useSyncExternalStore(subscribe, snapshot, () => null)
  const history = records(raw)
  const latest = history.at(-1)
  const active = latest?.visits || latest?.calculators
  const blocked = raw === 'unavailable'
  const prompt = !quiet && raw !== null && !latest && !blocked && raw !== 'declined'
  const dialog = useRef(null)
  usePageViews(latest?.visits, lang)

  function openSettings() {
    // Restore the saved choices even after dismissing an edited form with Escape.
    dialog.current.querySelector('form').reset()
    dialog.current.showModal()
  }
  function choose(visits, calculators) {
    dialog.current.close()
    saveChoice(lang, visits, calculators)
  }
  function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    choose(form.has('visits'), form.has('calculators'))
  }
  const policy = (
    <a href={root + 'datenschutz/#statistik'} target="_blank" rel="noreferrer">
      {labels.policy}
    </a>
  )
  const status = !active
    ? labels.off
    : latest.visits && latest.calculators
      ? labels.on
      : labels.partial
  return (
    <div className="privacy-controls" data-nosnippet="">
      <div className="privacy-footer">
        <button id="statistics" type="button" onClick={openSettings} aria-haspopup="dialog">
          <SlidersHorizontal size={17} aria-hidden="true" />
          {labels.settings}
        </button>
        <small role="status">
          {blocked ? labels.unavailable : latest || raw === 'declined' ? status : ''}
        </small>
        {active && (
          <button type="button" onClick={() => choose(false, false)}>
            {labels.withdraw}
          </button>
        )}
      </div>
      {prompt && (
        <aside className="statistics statistics-prompt" aria-labelledby="privacy-title">
          <PrivacyHeading id="privacy-title" labels={labels} />
          <p>{labels.question}</p>
          <div className="privacy-actions">
            <button type="button" onClick={() => choose(false, false)}>
              {labels.decline}
            </button>
            <button type="button" onClick={() => choose(true, true)}>
              {labels.allow}
            </button>
          </div>
          <div className="privacy-links">
            <button
              type="button"
              className="privacy-icon"
              onClick={openSettings}
              aria-haspopup="dialog"
              aria-label={labels.settings}
              title={labels.settings}
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              {labels.customise}
            </button>
            {policy}
          </div>
        </aside>
      )}
      <dialog className="privacy-dialog" key={raw} ref={dialog} aria-label={labels.settings}>
        <form onSubmit={submit}>
          <PrivacyHeading labels={labels} />
          <button
            className="privacy-icon"
            type="button"
            onClick={() => dialog.current.close()}
            aria-label={labels.close}
          >
            <X size={21} aria-hidden="true" />
          </button>
          <div className="privacy-option">
            <b>{labels.necessary}</b>
            <small>{labels.always}</small>
            <p>{labels.essentialText}</p>
          </div>
          {['visits', 'calculators'].map((purpose) => (
            <label className="privacy-option" key={purpose}>
              <b>{labels[purpose]}</b>
              <input
                type="checkbox"
                role="switch"
                name={purpose}
                defaultChecked={latest?.[purpose] ?? false}
                disabled={blocked}
                aria-label={labels[purpose]}
                aria-describedby={'privacy-' + purpose}
              />
              <p id={'privacy-' + purpose}>{labels[purpose + 'Text']}</p>
            </label>
          ))}
          <p>{labels.legal}</p>
          <div className="privacy-details">
            {policy}
            {latest && (
              <a
                download="equa-privacy.json"
                href={
                  'data:application/json;charset=utf-8,' +
                  encodeURIComponent(JSON.stringify(history, null, 2))
                }
              >
                <Download size={15} aria-hidden="true" />
                {labels.receipt}
              </a>
            )}
          </div>
          {latest && (
            <p className="privacy-time">
              {labels.local} ·{' '}
              <time dateTime={latest.time}>
                {new Date(latest.time).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB')}
              </time>{' '}
              · v{latest.version}
            </p>
          )}
          {blocked ? (
            <p>{labels.unavailable}</p>
          ) : (
            <div className="privacy-actions">
              <button type="button" onClick={() => choose(false, false)}>
                {labels.rejectAll}
              </button>
              <button type="submit">{labels.save}</button>
            </div>
          )}
        </form>
      </dialog>
    </div>
  )
}
