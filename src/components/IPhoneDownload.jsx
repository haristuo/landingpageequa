import { ArrowUpRight, Mail, X } from 'lucide-react'
import { useLang } from '../LanguageContext'
import { appStoreUrl } from '../lib/iphone'
import { WaitlistSignup } from './WaitlistSignup'
import './iphone-download.css'

export function IPhoneDownload({ tone, onNotify }) {
  const { t } = useLang()
  const copy = t.iphone
  const label = (
    <>
      <svg
        className="phone-download-icon"
        aria-hidden="true"
        width="26"
        height="34"
        viewBox="0 0 26 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <rect x="3" y="1.5" width="20" height="31" rx="5" />
        <path d="M10 5h6M13 11v11m-5-5 5 5 5-5M11 29h4" />
      </svg>
      <span>
        <small>{appStoreUrl ? copy.store : copy.soon}</small>
        {appStoreUrl ? copy.download : copy.notify}
      </span>
      <ArrowUpRight size={20} aria-hidden="true" />
    </>
  )
  const className = 'pill iphone-download ' + tone
  return appStoreUrl ? (
    <a className={className} href={appStoreUrl}>
      {label}
    </a>
  ) : (
    <button
      className={className}
      type="button"
      aria-controls="signup-dialog"
      aria-haspopup="dialog"
      onClick={onNotify}
    >
      {label}
    </button>
  )
}

export function IPhoneSignup({ dialogRef }) {
  const { t, lang } = useLang()
  if (appStoreUrl) return null
  return (
    <dialog
      id="signup-dialog"
      className="napoli-dialog"
      ref={dialogRef}
      aria-labelledby="signup-title"
      aria-describedby="signup-description"
    >
      <button
        type="button"
        className="dialog-close"
        aria-label={lang === 'de' ? 'Schließen' : 'Close'}
        onClick={() => dialogRef.current.close()}
      >
        <X />
      </button>
      <p className="eyebrow">
        <Mail size={17} />
        {t.nav.waitlist}
      </p>
      <h2 id="signup-title">
        {t.iphone.dialog} <em>{t.iphone.emphasis}</em>
      </h2>
      <p id="signup-description">{t.iphone.description}</p>
      <WaitlistSignup />
      <a className="privacy-link" href="/datenschutz/">
        {lang === 'de' ? 'Datenschutz & Widerruf' : 'Privacy & withdrawal'}
      </a>
    </dialog>
  )
}
