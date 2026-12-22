import { useLang } from '../LanguageContext'
import { appStoreUrl } from '../lib/iphone'
import './iphone-download.css'

export function IPhoneDownload({ intro = false }) {
  const { t, lang } = useLang()
  const badge = (
    <img
      className="app-store-badge"
      src={'/app-store/' + (lang === 'de' ? 'de' : 'en') + '.svg'}
      width="180"
      height="60"
      alt={appStoreUrl ? t.iphone.store : 'App Store'}
    />
  )

  if (appStoreUrl) {
    return (
      <a className="iphone-download" href={appStoreUrl}>
        {badge}
      </a>
    )
  }

  const preview = (
    <>
      {badge}
      <span className="release-status">{t.iphone.soon}</span>
    </>
  )
  return intro ? (
    <a className="iphone-download" href="#download" aria-label={t.iphone.preview}>
      {preview}
    </a>
  ) : (
    <div className="iphone-download">{preview}</div>
  )
}
