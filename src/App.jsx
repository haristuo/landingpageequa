import { Dinner } from './Dinner'
import { FriendInvite } from './FriendInvite'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Globe2,
  Menu,
  X,
  Utensils,
  ChartPie,
  Trophy,
  UsersRound,
  LayoutDashboard,
  Check,
  ChevronDown,
} from 'lucide-react'
import { useLang } from './LanguageContext'
import { WaitlistSignup } from './components/WaitlistSignup'
import { SocialLinks } from './components/SocialLinks'

import { Details, Directory } from './Details'
import { pages } from './pages'

function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/equa-wordmark.png" alt="Equa" />
    </a>
  )
}

function Header({ sub }) {
  const { t, lang, toggleLang } = useLang()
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
        <a onClick={close} href={(sub ? '/' : '') + '#features'}>
          {de ? 'Die App' : 'The app'}
        </a>
        <a onClick={close} href={(sub ? '/' : '') + '#how-it-works'}>
          {de ? 'Kennst du das?' : 'Sound familiar?'}
        </a>
        <a onClick={close} href={(sub ? '/' : '') + '#testimonials'}>
          {t.nav.testimonials}
        </a>
      </nav>
      <div className="tools">
        <button
          className="lang"
          onClick={toggleLang}
          aria-label={de ? 'Switch to English' : 'Auf Deutsch wechseln'}
        >
          <Globe2 size={17} />
          {de ? 'EN' : 'DE'}
        </button>
        <a className="pill dark" onClick={close} href={(sub ? '/' : '') + '#waitlist'}>
          {t.nav.waitlist}
          <ArrowUpRight size={18} />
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

function Hero() {
  const de = useLang().lang === 'de'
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
        <a className="pill mint" href="#waitlist">
          {de ? 'Auf die Warteliste' : 'Join the waitlist'} <ArrowUpRight size={21} />
        </a>
      </div>
      <a className="ticket" href="#how-it-works">
        <span className="boat">
          <Utensils size={24} />
        </span>
        <span>
          <b>{de ? '„Wer hatte den Wein?“' : '“Who had the wine?”'}</b>
          <small>{de ? 'Abendessen am Strand' : 'Dinner on the beach'}</small>
        </span>
        <ArrowDown size={18} />
      </a>
    </section>
  )
}

function GroupExample() {
  const de = useLang().lang === 'de'
  return (
    <div className="phone-example group-example">
      <small>{de ? 'Beispielgruppe' : 'Sample group'}</small>
      <img src="/dinner-small.webp" alt="" loading="lazy" />
      <h3>{de ? 'Am Strand' : 'Beach dinner'}</h3>
      <p>{de ? '6 Freunde' : '6 friends'}</p>
      <ul>
        {[de ? 'Du' : 'You', 'Mia', 'Ben', 'Liv', 'Leo', 'Ada'].map((name) => (
          <li key={name}>
            <span>{name[0]}</span>
            {name}
          </li>
        ))}
      </ul>
      <a href="/reisen/">
        {de ? 'Reisekosten teilen' : 'Split travel costs'} <ArrowUpRight size="1em" />
      </a>
    </div>
  )
}

function QuizExample() {
  const de = useLang().lang === 'de'
  const [picked, setPicked] = useState(null)
  const correct = picked === 1
  return (
    <div className="phone-example quiz-example">
      <small>{de ? 'Beispielfrage' : 'Sample question'}</small>
      <Trophy aria-hidden="true" />
      <h3>
        {de ? 'Was bedeutet „Tiramisù“ auf Italienisch?' : 'What does “tiramisù” mean in Italian?'}
      </h3>
      {(de
        ? ['Süßer Traum', 'Zieh mich hoch', 'Noch ein Stück']
        : ['Sweet dream', 'Pick me up', 'One more slice']
      ).map((answer, n) => (
        <button
          key={n}
          aria-pressed={picked === n}
          onClick={() => setPicked(n)}
          data-correct={picked === n && correct}
        >
          {answer}
          {picked === n && (correct ? <Check size={18} /> : <X size={18} />)}
        </button>
      ))}
      <p aria-live="polite">
        {picked !== null &&
          (correct ? (de ? 'Richtig!' : 'Correct!') : de ? 'Versuch’s noch mal.' : 'Try again.')}
      </p>
    </div>
  )
}

function Preview() {
  const { lang, t } = useLang()
  const de = lang === 'de'
  const [selected, setSelected] = useState(0)
  const views = [
    {
      icon: <LayoutDashboard />,
      title: 'Dashboard',
      desc: de
        ? 'Du hast für den Tisch bezahlt. Auf dem Dashboard siehst du, wer dir noch Geld schuldet und was du selbst noch zurückzahlen musst.'
        : 'You paid for dinner. The dashboard shows what each friend owes you and who you still need to pay back.',
      image: '/app-1.webp',
    },
    {
      icon: <ChartPie />,
      title: de ? 'Statistiken' : 'Statistics',
      desc: de
        ? 'Vergleiche deine Ausgaben mit dem Vormonat und sieh, mit wem du am meisten teilst.'
        : 'Compare spending with last month and see who you share the most expenses with.',
      image: '/app-2.webp',
    },
    {
      icon: <UsersRound />,
      title: t.features.friends.title,
      desc: de
        ? 'Lege eine Gruppe für den Urlaub an. Auch Freunde ohne Konto zählen mit. Dein eigener Anteil wird von der Rechnung abgezogen.'
        : 'Start a group for the trip. Even friends without an account count. Equa deducts your own share from the total.',
      example: <GroupExample />,
    },
    {
      icon: <Trophy />,
      title: t.features.quiz.title,
      pro: true,
      desc: de
        ? 'Spiel gegen deine Freunde und reduziere deine Schulden mit richtigen Antworten. Probier die Frage im Handy aus.'
        : 'Challenge friends to a quiz to reduce what you owe. Try the sample question on the phone.',
      example: <QuizExample />,
    },
  ]
  const current = views[selected]
  return (
    <section id="features" className="product">
      <div className="details">
        <p className="label">{de ? 'Die App' : 'The app'}</p>
        <h2>
          {de ? 'Alles im ' : 'All in '}
          <em>{de ? 'Blick.' : 'one place.'}</em>
        </h2>
        <div
          className="feature-list"
          role="group"
          aria-label={de ? 'App-Ansicht wählen' : 'Choose app view'}
        >
          {views.map(({ icon, title, desc, pro }, i) => (
            <div className="choice" key={i}>
              <button
                type="button"
                aria-controls="app-screen"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
              >
                {icon}
                <span>{title}</span>
                {pro && <small>Pro</small>}
                <ChevronDown aria-hidden="true" />
              </button>
              {selected === i && <p>{desc}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="coast" data-view={selected}>
        <div className="tour controls">
          <button
            aria-label={de ? 'Vorherige Ansicht' : 'Previous screen'}
            onClick={() => setSelected((selected + views.length - 1) % views.length)}
          >
            <ArrowLeft size={18} />
          </button>
          <span aria-live="polite">
            <span className="sr-only">{current.title} · </span>
            0{selected + 1} / 04
          </span>
          <button
            aria-label={de ? 'Nächste Ansicht' : 'Next screen'}
            onClick={() => setSelected((selected + 1) % views.length)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="device" id="app-screen" aria-label={current.title} role="group">
          <img className="bezel" src="/iphone-frame.svg" width="440" height="901" alt="" />
          <div className="screen" key={selected}>
            {current.image ? (
              <img
                loading="lazy"
                src={current.image}
                alt={'Equa · ' + current.title}
                width="720"
                height="1561"
              />
            ) : (
              current.example
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Stories() {
  const { t, lang } = useLang()
  const de = lang === 'de'
  const list = t.testimonials.items
  const photos = [
    ['flat', 'Abendessen in der WG', 'Dinner with flatmates'],
    ['coast', 'Urlaub mit Freunden', 'A holiday with friends'],
    ['shop', 'Auf dem Wochenmarkt', 'At the farmers’ market'],
  ]
  const [i, setIndex] = useState(0)
  return (
    <section id="testimonials" className="stories content">
      <div className="postcard" key={photos[i][0]}>
        <img
          src={'/' + photos[i][0] + '-story.webp'}
          width="960"
          height="960"
          alt={photos[i][de ? 1 : 2]}
          loading="lazy"
        />
        <span>{de ? 'Symbolfoto' : 'Illustrative photo'}</span>
      </div>
      <div className="review">
        <h2 className="label">{t.testimonials.heading}</h2>
        <figure key={i} aria-live="polite">
          <blockquote>
            {de ? '„' : '“'}
            {list[i].quote}
            {de ? '“' : '”'}
          </blockquote>
          <figcaption>
            {list[i].name} <span>· {photos[i][de ? 1 : 2]}</span>
          </figcaption>
        </figure>
        <div className="controls">
          <button
            aria-label={de ? 'Vorherige Bewertung' : 'Previous review'}
            onClick={() => setIndex((i + list.length - 1) % list.length)}
          >
            <ArrowLeft size={20} />
          </button>
          {i + 1} / {list.length}
          <button
            aria-label={de ? 'Nächste Bewertung' : 'Next review'}
            onClick={() => setIndex((i + 1) % list.length)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default function App({
  path = typeof window === 'undefined' ? '' : window.location.pathname,
}) {
  const id = path.split('/')[1]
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
          <Hero />
          <Preview />
          <Dinner />
          <Stories />
          <section id="waitlist" className="signup">
            <div>
              <p className="label">{de ? 'Bald für iOS' : 'Coming to iOS'}</p>
              <h2>
                {de ? 'Sei von Anfang ' : 'Be there from '}
                <em>{de ? 'an dabei.' : 'day one.'}</em>
              </h2>
              <WaitlistSignup />
              <a className="privacy-link" href="/datenschutz/">
                {de ? 'Datenschutz & Widerruf' : 'Privacy & withdrawal'}
              </a>
            </div>
            <picture>
              <source media="(max-width: 760px)" srcSet="/bootstour-mobile.webp" />
              <img loading="lazy" width="1962" height="801" src="/bootstour.webp" alt="" />
            </picture>
          </section>
        </main>
      )}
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
    </div>
  )
}
