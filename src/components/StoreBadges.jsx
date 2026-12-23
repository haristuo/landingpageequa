import { useLang } from '../LanguageContext'
import { appStoreUrl, googlePlayUrl, storeLinks } from '../lib/stores'
import './store-badges.css'

export function StoreBadges({ intro = false }) {
  const { t, lang } = useLang()
  const labels = t.download
  const stores = [
    { name: 'App Store', href: appStoreUrl, image: '/app-store/' + lang + '.svg', alt: labels.store, style: 'app-store-badge' },
    { name: 'Google Play', href: googlePlayUrl, image: '/google-play/' + lang + '.png', alt: labels.play, style: 'google-play-badge' },
  ]
  const pending = stores.filter(store => !store.href)
  const preview = intro && !storeLinks.length
  const Wrapper = preview ? 'a' : 'div'
  return (
    <Wrapper className="store-download" href={preview ? '#download' : undefined}>
      <span className="store-pair">
        {stores.map(({ name, href, image, alt, style }) => {
          const badge = <img className={style} src={image} alt={href ? alt : name} />
          return href ? <a key={name} href={href}>{badge}</a> : <span key={name}>{badge}</span>
        })}
      </span>
      {pending.length > 0 && (
        <span className="release-status">
          {pending.length === 2 ? labels.soon : labels.pending + pending[0].name}
        </span>
      )}
    </Wrapper>
  )
}
