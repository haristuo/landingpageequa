import { Statistics } from './components/Statistics'
import { IPhoneDownload } from './components/IPhoneDownload'
import { openingStory, stories } from './seasons'
import { FriendInvite } from './FriendInvite'
import { useEffect, useRef, useState } from 'react'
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
      <img src="/equa-wordmark.png" alt="Equa" />
    </a>
  )
}

function Header({ sub }) {
  const { t, lang, toggleLang, root, alternate } = useLang()
  const de = lang === 'de'
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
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
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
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
        <a onClick={close} href={(sub ? root : '') + '#how-it-works'}>
          {de ? 'Kennst du das?' : 'Sound familiar?'}
        </a>
        <a onClick={close} href={(sub ? root : '') + '#testimonials'}>
          {t.nav.testimonials}
        </a>
      </nav>
      <div className="tools">
        <a
          href={alternate}
          hrefLang={de ? 'en' : 'de'}
          className="lang"
          onClick={toggleLang}
          aria-label={de ? 'Switch to English' : 'Auf Deutsch wechseln'}
        >
          <Globe2 size={17} />
          {de ? 'EN' : 'DE'}
        </a>
        <a className="pill dark" onClick={close} href={(sub ? root : '') + '#download'}>
          {t.iphone.nav}
          <ArrowDown size={18} />
        </a>
        <button
          ref={trigger}
          className="hamburger"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={de ? 'Menü' : 'Menu'}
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
        <img src="/adria.webp" fetchPriority="high" alt="" />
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

export default function App({
  path = typeof window === 'undefined' ? '' : window.location.pathname,
}) {
  const { id } = route(path)
  const [story, setStory] = useState(() => {
    if (typeof window === 'undefined') return 2
    return openingStory(
      new URLSearchParams(window.location.search).get('ort'),
      new Date().getMonth() + 1,
    )
  })
  const sub = Object.hasOwn(pages, id)
  const { lang, t } = useLang()
  const de = lang === 'de'
  if (id === 'friend-qr') return <FriendInvite />
  return (
    <div id="top" className="page">
      <Header sub={sub} />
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
