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
  Sailboat,
  ChartPie,
  LayoutDashboard,
  Plus,
  Minus,
  Check,
  ChevronDown,
} from 'lucide-react'
import { useLang } from './LanguageContext'
import { WaitlistSignup } from './components/WaitlistSignup'

function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/equa-wordmark.png" alt="Equa" />
    </a>
  )
}

function Header() {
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
        <a onClick={close} href="#how-it-works">
          {t.nav.howItWorks}
        </a>
        <a onClick={close} href="#features">
          {de ? 'Die App' : 'The app'}
        </a>
        <a onClick={close} href="#testimonials">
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
        <a className="pill dark" onClick={close} href="#waitlist">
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
          <Sailboat size={24} />
        </span>
        <span>
          <b>{de ? 'Bootstour' : 'Boat trip'}</b>
          <small>{de ? '4 Personen' : '4 people'}</small>
        </span>
        <span>
          <b>{de ? '120,00 €' : '€120.00'}</b>
          <small>{de ? '30 € pro Person' : '€30 each'}</small>
        </span>
        <ArrowDown size={18} />
      </a>
    </section>
  )
}

function SplitDemo() {
  const de = useLang().lang === 'de'
  const [amount, setAmount] = useState('120')
  const [people, setPeople] = useState(4)
  const valid = /^\d{1,6}([.,]\d{0,2})?$/.test(amount)
  const cents = valid ? Math.round(Number(amount.replace(',', '.')) * 100) : 0
  const share = Math.floor(cents / people)
  const extra = cents % people
  const euros = (n) =>
    new Intl.NumberFormat(de ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(
      n / 100,
    )
  return (
    <section id="how-it-works" className="split content">
      <div>
        <p className="label">{de ? 'So funktioniert’s' : 'How it works'}</p>
        <h2>
          {de ? 'Du zahlst vor.' : 'You cover it.'}
          <br />
          Equa <em>{de ? 'teilt auf.' : 'splits it.'}</em>
        </h2>
        <p className="body">
          {de
            ? 'Du hast die Bootstour für alle gebucht? Trag den Betrag ein und wähle, wer dabei war. Equa zeigt dir, wer dir wie viel schuldet.'
            : 'Booked the boat trip for everyone? Enter the total and pick who came along. Equa shows exactly who owes you what.'}
        </p>
      </div>
      <div className="demo">
        <div className="demo-title">
          <Sailboat /> {de ? 'Bootstour' : 'Boat trip'}
        </div>
        <label>
          {de ? 'Gesamtbetrag' : 'Total'}
          <span className="sum">
            <input
              value={amount}
              aria-invalid={!cents}
              onChange={(e) => setAmount(e.target.value)}
              onFocus={(e) => e.target.select()}
              inputMode="decimal"
              maxLength="9"
            />{' '}
            €
          </span>
        </label>
        <div className="row">
          {de ? 'Personen' : 'People'}
          <div className="stepper">
            <button
              disabled={people <= 2}
              aria-label={de ? 'Eine Person weniger' : 'Remove a person'}
              onClick={() => setPeople(people - 1)}
            >
              <Minus size={17} />
            </button>
            {people}
            <button
              disabled={people >= 99}
              aria-label={de ? 'Eine Person mehr' : 'Add a person'}
              onClick={() => setPeople(people + 1)}
            >
              <Plus size={17} />
            </button>
          </div>
        </div>
        <div className="result" aria-live="polite">
          {cents > 0 ? (
            <>
              <span>{de ? 'Pro Person' : 'Per person'}</span>
              <strong>
                {extra
                  ? extra +
                    ' × ' +
                    euros(share + 1) +
                    ' · ' +
                    (people - extra) +
                    ' × ' +
                    euros(share)
                  : euros(share)}
              </strong>
            </>
          ) : de ? (
            'Gib einen Betrag von 0,01 bis 999.999,99 € ein.'
          ) : (
            'Enter a total between €0.01 and €999,999.99.'
          )}
        </div>
      </div>
    </section>
  )
}

function Preview() {
  const { lang, t } = useLang()
  const de = lang === 'de'
  const [selected, setSelected] = useState(0)
  const views = [
    {
      icon: <LayoutDashboard size={22} />,
      title: 'Dashboard',
      desc: de
        ? 'Was bekommst du zurück? Was ist noch offen? Sieh alle Beträge pro Person und Gruppe auf einen Blick.'
        : 'See what you owe and what you’re owed, broken down by friend and group.',
    },
    {
      icon: <ChartPie size={22} />,
      title: de ? 'Statistiken' : 'Statistics',
      desc: de
        ? 'Vergleiche deine Ausgaben mit dem Vormonat und sieh, mit wem du am meisten teilst.'
        : 'Compare spending with last month and see who you share the most expenses with.',
    },
  ]
  return (
    <section id="features" className="product">
      <div className="device">
        <img
          key={selected}
          loading="lazy"
          src={'/app-' + (selected + 1) + '.webp'}
          alt={'Equa · ' + views[selected].title}
          width="720"
          height="1561"
        />
      </div>
      <div className="details">
        <p className="label">{de ? 'Die App' : 'The app'}</p>
        <h2>
          {de ? 'Alles im ' : 'All in '}
          <em>{de ? 'Blick.' : 'one place.'}</em>
        </h2>
        {views.map(({ icon, title, desc }, i) => (
          <div key={i} className="choice">
            <button onClick={() => setSelected(i)} aria-pressed={i === selected}>
              {icon} {title} {i === selected ? <Check /> : <ArrowRight />}
            </button>
            {i === selected && <p>{desc}</p>}
          </div>
        ))}
        <details>
          <summary>
            {t.features.friends.title}
            <ChevronDown />
          </summary>
          <p>{t.features.friends.desc}</p>
        </details>
        <details>
          <summary>
            {t.features.quiz.title} · Pro
            <ChevronDown />
          </summary>
          <p>{t.features.quiz.desc}</p>
        </details>
      </div>
    </section>
  )
}

function Stories() {
  const { t, lang } = useLang()
  const de = lang === 'de'
  const list = t.testimonials.items
  const [i, setIndex] = useState(0)
  return (
    <section id="testimonials" className="stories content">
      <h2 className="label">{t.testimonials.heading}</h2>
      <figure key={i} aria-live="polite">
        <blockquote>
          {de ? '„' : '“'}
          {list[i].quote}
          {de ? '“' : '”'}
        </blockquote>
        <figcaption>{list[i].name}</figcaption>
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
    </section>
  )
}

export default function App() {
  const { lang, t } = useLang()
  const de = lang === 'de'
  return (
    <div id="top" className="page">
      <Header />
      <main>
        <Hero />
        <SplitDemo />
        <Preview />
        <Stories />
        <section id="waitlist" className="signup">
          <div>
            <p className="label">{de ? 'Bald für iOS' : 'Coming to iOS'}</p>
            <h2>
              {de ? 'Sei von Anfang ' : 'Be there from '}
              <em>{de ? 'an dabei.' : 'day one.'}</em>
            </h2>
            <WaitlistSignup />
          </div>
          <picture>
            <source media="(max-width: 760px)" srcSet="/bootstour-mobile.webp" />
            <img loading="lazy" width="1962" height="801" src="/bootstour.webp" alt="" />
          </picture>
        </section>
      </main>
      <footer>
        <Brand />
        <span>{t.footer.copyright}</span>
        <a href="mailto:info@useequa.com">info@useequa.com</a>
        <a href="#top" aria-label={de ? 'Nach oben' : 'Back to top'}>
          <ArrowUp size={21} />
        </a>
      </footer>
    </div>
  )
}
