import { QuizDemo } from './QuizDemo'
import { useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  GripVertical,
  ChevronRight,
  RefreshCcw,
  ScanLine,
  Split,
  Users,
  Coins,
} from 'lucide-react'
import { useLang } from './LanguageContext'
import { pages } from './pages'
import './pro.css'

const items = [
  ['Toilettenpapier', 'Toilet paper', 695],
  ['Spülmittel', 'Dish soap', 265],
  ['Müllbeutel', 'Bin bags', 325],
  ['Schwämme', 'Sponges', 195],
  ['Waschmittel', 'Laundry detergent', 995],
  ['Badreiniger', 'Bathroom cleaner', 455],
  ['Putztücher', 'Cleaning cloths', 350],
]
const names = ['Mia', 'Leo', 'Nina', 'Max']
const total = items.reduce((sum, item) => sum + item[2], 0)

// The same mark as mobile/src/components/ui/ProMark.tsx in the app.
function ProMark() {
  return (
    <svg viewBox="0 0 40 40" width="27" height="27" aria-hidden="true">
      <path
        fill="#141928"
        d="M3 9Q2 5 5 7L13 13L18 4Q20 1 22 4L27 13L35 7Q38 5 37 9L34 30Q33 34 29 34H11Q7 34 6 30Z"
      />
      <rect x="13" y="18" width="14" height="3.5" rx="1.4" fill="#A4FFDC" />
      <rect x="13" y="24" width="14" height="3.5" rx="1.4" fill="#A4FFDC" />
    </svg>
  )
}

function Assignment({ owners, setOwners, shares, money, l }) {
  const pointer = useRef(null)
  const [picked, pick] = useState(null)
  const [drag, setDrag] = useState(null)
  const count = Object.keys(owners).length
  function assign(i, name) {
    if (i === null) return
    const next = { ...owners }
    if (name) next[i] = name
    else delete next[i]
    setOwners(next)
    pick(null)
  }
  function target(e) {
    const card = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-person]')
    return card?.dataset.person
  }
  function start(e, i) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointer.current = { i, x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  function move(e) {
    const p = pointer.current
    if (!p || p.id !== e.pointerId) return
    if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 5) return
    p.moved = true
    const box = e.currentTarget.parentElement.getBoundingClientRect()
    setDrag({ i: p.i, over: target(e), x: e.clientX - box.left, y: e.clientY - box.top })
  }
  function cancel() {
    pointer.current = null
    setDrag(null)
  }
  function end(e) {
    const p = pointer.current
    if (!p || p.id !== e.pointerId) return
    if (p.moved) {
      if (target(e)) assign(p.i, target(e))
    } else pick(picked === p.i ? null : p.i)
    cancel()
  }
  return (
    <div
      className="assignment"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          cancel()
          pick(null)
        }
      }}
    >
      <div className="scan-progress">
        <b>
          {l ? 'Mia paid' : 'Mia zahlt'} · {money(total)}
        </b>
        <button
          onClick={() => {
            setOwners(
              count ? {} : { 0: 'Mia', 1: 'Mia', 2: 'Nina', 3: 'Nina', 4: 'Leo', 5: 'Max', 6: 'Max' },
            )
            pick(null)
          }}
        >
          {count ? (l ? 'Reset' : 'Leeren') : l ? 'Fill example' : 'Beispiel füllen'}
        </button>
      </div>
      <div className="scan-meter">
        <span style={{ width: (100 * count) / items.length + '%' }} />
      </div>
      <p aria-live="polite">
        {picked !== null
          ? (l ? 'Pick a person for ' : 'Person wählen für ') + items[picked][l]
          : count === items.length
            ? l
              ? 'All items assigned'
              : 'Alle Posten zugeordnet'
            : l
              ? 'Drag each item to a person'
              : 'Zieh jeden Posten auf eine Person'}{' '}
        · {count}/7
      </p>
      <div className="scan-items">
        {items.map((item, i) => (
          <button
            key={i}
            aria-pressed={picked === i}
            className={drag?.i === i ? 'dragging' : ''}
            onPointerDown={(e) => start(e, i)}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={cancel}
            onLostPointerCapture={cancel}
            onClick={(e) => {
              if (e.detail === 0) pick(picked === i ? null : i)
            }}
          >
            <GripVertical aria-hidden="true" />
            {item[l]}
            <span>{owners[i]}</span>
            <b>{money(item[2])}</b>
          </button>
        ))}
        {drag && (
          <span aria-hidden="true" className="scan-float" style={{ left: drag.x, top: drag.y }}>
            {items[drag.i][l]} · {money(items[drag.i][2])}
          </span>
        )}
      </div>
      <div className="scan-targets">
        {names.map((name, i) => (
          <button
            key={name}
            data-person={name}
            data-over={drag?.over === name}
            data-filled={shares[i] > 0}
            onClick={() => assign(picked, name)}
          >
            <span>{name[0]}</span>
            {name}
            <b>{money(shares[i])}</b>
          </button>
        ))}
      </div>
      {owners[picked] && (
        <button className="scan-undo" onClick={() => assign(picked, null)}>
          {l ? 'Unassign item' : 'Zuordnung aufheben'}
        </button>
      )}
    </div>
  )
}

function ScanPreview({ l, step, setStep, receipt }) {
  const [owners, setOwners] = useState({})
  const amount = new Intl.NumberFormat(l ? 'en-IE' : 'de-DE', { style: 'currency', currency: 'EUR' })
  const money = (n) => amount.format(n / 100)
  const shares = names.map((name) =>
    items.reduce((sum, item, i) => sum + (owners[i] === name ? item[2] : 0), 0),
  )
  const ready = items.every((_, i) => owners[i]) && shares.slice(1).some(Boolean)
  const title = [
    ['Beleg scannen', 'Scan receipt'],
    ['Posten zuordnen', 'Assign items'],
    ['Deine Abrechnung', 'Your split'],
  ][step][l]
  return (
    <div className="mobile scan-preview" role="group" aria-label={l ? 'Receipt demo' : 'Bon-Demo'}>
      <img className="napoli-bezel" alt="" src="/iphone-frame.svg" />
      <div className="glass">
        <h2 aria-live="polite" ref={receipt} tabIndex={-1}>
          {title}
        </h2>
        {step === 0 && (
          <div className="scan-photo">
            <img
              alt={l ? 'Berlin grocery receipt for €32.80' : 'Berliner Kassenbon über 32,80 €'}
              src="/journal/receipt.webp"
            />
            <span aria-hidden="true" />
          </div>
        )}
        {step === 1 && <Assignment {...{ owners, setOwners, shares, money, l }} />}
        {step === 2 && (
          <div className="scan-rows">
            <div className="scan-refund">
              <Check aria-hidden="true" />
              {l ? 'Mia gets back' : 'Mia bekommt zurück'}
              <b>{money(total - shares[0])}</b>
            </div>
            {names.map((name, i) => (
              <p key={name}>
                <span className={'avatar a' + i}>{name[0]}</span>
                {name}
                <small>{i === 0 ? (l ? 'Own share' : 'Eigener Anteil') : l ? 'To Mia' : 'An Mia'}</small>
                <b>{money(shares[i])}</b>
              </p>
            ))}
            <button className="scan-edit" onClick={() => setStep(1)}>
              {l ? 'Edit items' : 'Posten ändern'}
            </button>
          </div>
        )}
        <button
          className="divide"
          disabled={step === 1 && !ready}
          onClick={() => {
            if (step === 2) setOwners({})
            setStep((step + 1) % 3)
          }}
        >
          {step === 0 ? <ScanLine /> : step === 1 ? <Split /> : <RefreshCcw />}
          {
            [
              ['Beispielbon scannen', 'Scan sample receipt'],
              [
                ready || step !== 1 || Object.keys(owners).length < 7
                  ? 'Aufteilen'
                  : 'Zweite Person wählen',
                ready || step !== 1 || Object.keys(owners).length < 7
                  ? 'Split bill'
                  : 'Add a second person',
              ],
              ['Neu starten', 'Start over'],
            ][step][l]
          }
        </button>
      </div>
    </div>
  )
}

export function Pro() {
  const { root, lang } = useLang()
  const l = Number(lang === 'en')
  const [step, setStep] = useState(0)
  const receipt = useRef(null)
  function tryDemo() {
    if (!step) setStep(1)
    receipt.current.focus({ preventScroll: true })
    receipt.current.closest('#bon').scrollIntoView({ block: 'center' })
  }
  return (
    <main className="pro-page">
      <section className="pro-hero">
        <div>
          <div className="pro-badge">
            <ProMark />
            {l ? 'App preview' : 'App-Vorschau'}
          </div>
          <h1>
            Equa <em>Pro.</em>
          </h1>
          <p className="body">{pages.pro[2][l]}</p>
          <ol>
            <li>
              <ScanLine />
              {l ? 'Scan Mia’s sample receipt.' : 'Scanne Mias Beispielbon.'}
            </li>
            <li>
              <Split />
              {l ? 'Drag items onto the people below.' : 'Zieh die Posten auf die Personen.'}
            </li>
            <li>
              <Check />
              {l ? 'See who owes Mia what.' : 'Sieh, wer Mia wie viel schuldet.'}
            </li>
          </ol>
          <button className="pill dark" onClick={tryDemo}>
            {step ? (l ? 'Back to demo' : 'Zur Demo') : l ? 'Try the demo' : 'Demo ausprobieren'}{' '}
            <ArrowRight size={18} />
          </button>
          <small>
            {l
              ? 'In development. The demo uses a sample, without camera access.'
              : 'In Entwicklung. Die Demo läuft ohne Kamerazugriff.'}
          </small>
        </div>
        <div id="bon">
          <ScanPreview l={l} step={step} setStep={setStep} receipt={receipt} />
        </div>
      </section>
      <QuizDemo />
      <section className="pro-travel">
        <img src="/journal/pro.webp" alt="" loading="lazy" width="1080" height="720" />
        <div>
          <h2>
            {l ? 'Beyond the ' : 'Auch auf '}
            <em>{l ? 'receipt.' : 'Reisen.'}</em>
          </h2>
          <h3>
            <Coins />
            {l ? 'Currency conversion' : 'Währungen umrechnen'}
          </h3>
          <p>
            {l
              ? 'Pay for a boat in baht and settle up in euros. We’re building a preview of the rate and converted amount so you can check both before saving.'
              : 'Das Boot in Baht bezahlen, zu Hause in Euro abrechnen. Wir arbeiten daran, dass du Kurs und Betrag vor dem Speichern prüfen kannst.'}
          </p>
          <h3>
            <Users />
            {l ? 'More groups and friends' : 'Mehr Gruppen und Freunde'}
          </h3>
          <p>
            {l
              ? 'Keep flat expenses, weekend trips and your sports club separate. Pro is designed to give you more room for each group and the people in it.'
              : 'WG, Wochenendtrip und Sportverein haben jeweils ihre eigene Kasse. Mit Pro planen wir Platz für weitere Gruppen und Freunde.'}
          </p>
          <a className="textlink" href={root + 'blog/belegscanner/'}>
            {l ? 'Inside our scanner test' : 'So testen wir den Scanner'} <ChevronRight size={18} />
          </a>
        </div>
      </section>
      <section className="pro-now">
        <h2>
          {l ? 'Splitting a bill ' : 'Schon heute '}
          <em>{l ? 'today?' : 'teilen?'}</em>
        </h2>
        <p>
          {l
            ? 'Enter your items by hand in the free web calculator. No account or Pro subscription required.'
            : 'Gib deine Posten von Hand im kostenlosen Webrechner ein. Dafür brauchst du weder ein Konto noch Equa Pro.'}
        </p>
        <a className="pill dark" href={root + 'einkauf-teilen/'}>
          {l ? 'Split a grocery bill' : 'Einkauf aufteilen'} <ArrowRight size={18} />
        </a>
      </section>
    </main>
  )
}
