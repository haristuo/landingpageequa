import { useEffect, useState } from 'react'
import { ArrowUpRight, Globe2 } from 'lucide-react'
import { useLang } from './LanguageContext'

// The fragment stays on the device. No account lookup or friendship writes here.
function readId() {
  if (typeof window === 'undefined') return null
  const id = window.location.hash.slice(1)
  return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id) ? id : null
}

export function FriendInvite() {
  const { t, lang, toggleLang, root } = useLang()
  const copy = t.invitation
  const [id, setId] = useState(readId)
  useEffect(() => {
    document.title = copy.title
    document.documentElement.lang = lang
    const read = () => setId(readId())
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [lang, copy.title])
  return (
    <div className="invitation">
      <header className="bar">
        <a className="brand" href={root}><img src="/equa-wordmark.png" alt="Equa" /></a>
        <button className="lang" onClick={toggleLang} aria-label={lang === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}>
          <Globe2 size={17} />{lang === 'de' ? 'EN' : 'DE'}
        </button>
      </header>
      <main>
        <p className="label">{copy.label}</p>
        <h1>{copy.heading} <em>{copy.emphasis}</em></h1>
        <p>{id ? copy.hint : copy.invalid}</p>
        {id && <a className="pill mint" href={'equa://friend-qr?id=' + id}>{copy.open}<ArrowUpRight size={20} /></a>}
      </main>
      <a className="invite-download" href={root + '#download'}>{t.download.nav} <ArrowUpRight size={17} /></a>
      <a href={root + 'datenschutz/#konto'}>{lang === 'de' ? 'Datenschutz' : 'Privacy'}</a>
    </div>
  )
}
