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
  Sailboat,
  ChartPie,
  Trophy,
  UsersRound,
  Pencil,
  LayoutDashboard,
  Plus,
  Minus,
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
        <a onClick={close} href={(sub ? '/' : '') + '#how-it-works'}>
          {t.nav.howItWorks}
        </a>
        <a onClick={close} href={(sub ? '/' : '') + '#features'}>
          {de ? 'Die App' : 'The app'}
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

function useSplit() {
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
  return { amount, setAmount, people, setPeople, cents, share, extra, euros }
}

function SplitDemo({ split }) {
  const de = useLang().lang === 'de'
  const { amount, setAmount, people, setPeople, cents, share, extra, euros } = split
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
            ? 'Du hast die Bootstour für alle gebucht? Gib den Preis und die Personenzahl ein. Equa rechnet aus, wie viel jeder zahlt.'
            : 'Booked the boat trip for everyone? Enter the total and the number of people. Equa works out each person’s share.'}
        </p>
        <a className="more" href="/rechner/">
          {de ? 'Mehrere Ausgaben aufteilen' : 'Split multiple expenses'} <ArrowRight size={19} />
        </a>
      </div>
      <div className="demo">
        <div className="demo-title">
          <h3>{de ? 'Bootstour' : 'Boat trip'}</h3>
        </div>
        <label>
          {de ? 'Gesamtbetrag' : 'Total'}
          <span className="sum">
            <Pencil size={15} aria-hidden="true" />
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
        <div className={extra ? 'result remainder' : 'result'} aria-live="polite">
          {cents > 0 ? (
            <>
              <span>{de ? 'Pro Person' : 'Per person'}</span>
              <strong key={cents + '-' + people}>
                {extra ? (
                  <>
                    <span>
                      {extra} × {euros(share + 1)}
                    </span>
                    <span>
                      {people - extra} × {euros(share)}
                    </span>
                  </>
                ) : (
                  euros(share)
                )}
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

function GroupExample({ split }) {
  const de = useLang().lang === 'de'
  const { people, cents, share, extra, euros } = split
  const mine = share + Number(extra > 0)
  return (
    <div className="phone-example group-example">
      <small>{de ? 'Beispielgruppe' : 'Example group'}</small>
      <img src="/segelboot.webp" alt="" />
      <h3>{de ? 'Bootstour' : 'Boat trip'}</h3>
      <p>
        {people} {de ? 'Personen' : 'people'}
      </p>
      {cents > 0 ? (
        <>
          <dl>
            <div>
              <dt>{de ? 'Du hast bezahlt' : 'You paid'}</dt>
              <dd>{euros(cents)}</dd>
            </div>
            <div>
              <dt>{de ? 'Dein Anteil' : 'Your share'}</dt>
              <dd>{euros(mine)}</dd>
            </div>
          </dl>
          <p>{de ? 'Du bekommst zurück' : 'You get back'}</p>
          <strong>{euros(cents - mine)}</strong>
        </>
      ) : (
        <p>
          {de
            ? 'Gib im Rechner einen gültigen Betrag ein.'
            : 'Enter a valid amount in the calculator.'}
        </p>
      )}
      <a href="#how-it-works">
        {de ? 'Betrag ändern' : 'Edit amount'} <ArrowUpRight size={16} />
      </a>
    </div>
  )
}

function QuizExample() {
  const de = useLang().lang === 'de'
  const [picked, setPicked] = useState(null)
  const correct = picked === 18
  return (
    <div className="phone-example quiz-example">
      <small>{de ? 'Beispielfrage' : 'Sample question'}</small>
      <Trophy aria-hidden="true" />
      <h3>
        {de
          ? 'Ihr teilt 72 € zu viert. Was zahlst du?'
          : 'Four of you split €72. What’s your share?'}
      </h3>
      {[16, 18, 24].map((n) => (
        <button
          key={n}
          aria-pressed={picked === n}
          onClick={() => setPicked(n)}
          data-correct={picked === n && correct}
        >
          {de ? n + ' €' : '€' + n}
          {picked === n && (correct ? <Check size={18} /> : <X size={18} />)}
        </button>
      ))}
      <p aria-live="polite">
        {picked !== null &&
          (correct
            ? de
              ? 'Richtig! 72 ÷ 4 = 18.'
              : 'Correct! 72 ÷ 4 = 18.'
            : de
              ? 'Versuch’s noch mal.'
              : 'Try again.')}
      </p>
    </div>
  )
}

function Preview({ split }) {
  const { lang, t } = useLang()
  const de = lang === 'de'
  const [selected, setSelected] = useState(0)
  const views = [
    {
      icon: <LayoutDashboard />,
      title: 'Dashboard',
      desc: de
        ? 'Was bekommst du zurück? Was ist noch offen? Sieh alle Beträge pro Person und Gruppe auf einen Blick.'
        : 'See what you owe and what you’re owed, broken down by friend and group.',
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
        ? 'Lade Freunde ein und teile die Kosten. Ändere oben den Preis der Bootstour und sieh hier, wie viel du zurückbekommst.'
        : 'Invite friends to a group. See how much you get back for the boat trip using the numbers from the calculator.',
      example: <GroupExample split={split} />,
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
      <div className="coast">
        <div className="device" id="app-screen" aria-label={current.title} role="group">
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

export default function App({
  path = typeof window === 'undefined' ? '' : window.location.pathname,
}) {
  const id = path.split('/')[1]
  const sub = Object.hasOwn(pages, id)
  const split = useSplit()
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
          <SplitDemo split={split} />
          <Preview split={split} />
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
