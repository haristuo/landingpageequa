import { appStoreUrl } from './lib/iphone'
import { Statistics } from './components/Statistics'
import { IPhoneDownload } from './components/IPhoneDownload'
import { openingStory, stories } from './seasons'
import { FriendInvite } from './FriendInvite'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUp, Globe2, MapPin, Menu, X } from 'lucide-react'
import { useLang } from './LanguageContext'
import { Seasons, HomeFooter } from './Napoli'
import { SocialLinks } from './components/SocialLinks'

import { Details, Directory } from './Details'
import { route } from './lib/seo'
import { pages } from './pages'

function Brand() {
  const { root } = useLang()
  return (
    <a className="brand" href={root}>
      <img src="/responsive/wordmark.webp" width="400" height="131" alt="Equa" />
    </a>
  )
}

function Header({ sub, journal }) {
  const { t, lang, toggleLang, root, alternate } = useLang()
  const de = lang === 'de'
  const download = appStoreUrl || (sub ? root : '') + '#download'
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    if (!open) return
    const outside = e => {
      if (!header.current?.contains(e.target)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 901px)')
    const collapse = () => setOpen(false)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    desktop.addEventListener('change', collapse)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      desktop.removeEventListener('change', collapse)
    }
  }, [open])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const close = () => setOpen(false)
  return (
    <header
      className="bar"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          close()
          trigger.current.focus()
        }
      }}
      ref={header}
    >
      <Brand />
      <nav
        id="navigation"
        className={open ? 'open' : ''}
        aria-label={de ? 'Hauptmenü' : 'Main navigation'}
      >
        <a onClick={close} href={(sub ? root : '') + '#features'}>
          {de ? 'Die App' : 'The app'}
        </a>
        <a onClick={close} href={root + 'pro/'}>Equa Pro</a>
        <a onClick={close} href={root + 'blog/'}>Blog</a>
        {journal ? <>
          <a onClick={close} href={root+'ueber-uns/'}>{de ? 'Über uns' : 'About us'}</a>
          <a onClick={close} href={root+'hilfe/'}>FAQ</a>
          <a onClick={close} className="pill dark menu-download" href={download}>Download</a>
        </> : <>
        <a onClick={close} href={(sub ? root : '') + '#how-it-works'}>
          {de ? 'Kennst du das?' : 'Sound familiar?'}
        </a>
        <a onClick={close} href={(sub ? root : '') + '#testimonials'}>
          {t.nav.testimonials}
        </a>
        </>}
      </nav>
      <div className="tools">
        <a
          href={alternate}
          hrefLang={de ? 'en' : 'de'}
          className="lang"
          onClick={e => { close(); toggleLang(e) }}
          aria-label={de ? 'Switch to English' : 'Auf Deutsch wechseln'}
        >
          <Globe2 size={17} />
          {de ? 'EN' : 'DE'}
        </a>
        <a className="pill dark" onClick={close} href={download}>
          {journal || appStoreUrl ? 'Download' : t.iphone.nav}
          <ArrowDown size={18} />
        </a>
        <button
          ref={trigger}
          className="hamburger"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? (de ? 'Menü schließen' : 'Close menu') : (de ? 'Menü' : 'Menu')}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero({ onDinner }) {
  const de = useLang().lang === 'de'
  const dinner = stories[1]
  return (
    <section className="cover">
      <picture>
        <source media="(max-width: 760px)" srcSet="/adria-mobile.webp" />
        <img src="/adria.webp" width="1902" height="827" fetchPriority="high" alt="" />
      </picture>
      <div className="intro">
        <h1>
          Split. Pay.
          <br />
          <em>Done.</em>
        </h1>
        <p>
          {de
            ? 'Gemeinsame Ausgaben einfach teilen. Im Urlaub, in der WG und mit Freunden.'
            : 'Split shared expenses with friends, on holiday and at home.'}
        </p>
        <IPhoneDownload intro />
      </div>
      <a className="ticket" href="#how-it-works" onClick={onDinner}>
        <span aria-hidden="true" className="ticket-photo quadrant q1" />
        <span className="ticket-copy">
          <small>
            <MapPin size={13} aria-hidden="true" />
            Napoli · <time>{dinner.time}</time>
          </small>
          <b>{dinner.film[de ? 0 : 1]}</b>
          <span className="sr-only">{de ? 'Zum Gruppenchat' : 'Open group chat'}</span>
        </span>
        <span className="ticket-arrow" aria-hidden="true">
          <ArrowDownRight size={20} />
        </span>
      </a>
    </section>
  )
}

// The prerender uses the winter film. Select the local season after hydration.
const subscribe = () => () => {}
const winter = () => 2
function localStory() {
  return openingStory(new URLSearchParams(location.search).get('ort'), new Date().getMonth() + 1)
}

export default function App({
  path = typeof window === 'undefined' ? '' : window.location.pathname,
}) {
  const { id } = route(path)
  const initial = useSyncExternalStore(subscribe, localStory, winter)
  const [selected, setStory] = useState(null)
  const story = selected ?? initial
  const sub = Object.hasOwn(pages, id)
  const journal = sub && (id === 'blog' || id.startsWith('blog/'))
  const { lang, t } = useLang()
  const de = lang === 'de'
  if (id === 'friend-qr') return <FriendInvite />
  return (
    <div id="top" className={journal ? "page journal-page" : "page"}>
      <Header sub={sub} journal={journal} />
      {sub ? (
        <Details id={id} />
      ) : (
        <main>
          <Hero onDinner={() => setStory(1)} />
          <Seasons selected={story} select={setStory} />
        </main>
      )}
      {sub ? (
        <>
          <Directory />
          <footer>
            <Brand />
            <span>{t.footer.copyright}</span>
            <a href="mailto:info@useequa.com">info@useequa.com</a>
            <SocialLinks />
            <a href="#top" aria-label={de ? 'Nach oben' : 'Back to top'}>
              <ArrowUp size={21} />
            </a>
          </footer>
        </>
      ) : (
        <HomeFooter brand={<Brand />} />
      )}
      <Statistics />
    </div>
  )
}
