import { Cinema } from './Cinema'
import { useState, useEffect, useRef } from 'react'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  ChevronDown,
  Signal,
  Wifi,
  BatteryFull,
  MapPin,
  RotateCcw,
  Send,
} from 'lucide-react'
import { useLang } from './LanguageContext'
import { IPhoneDownload } from './components/IPhoneDownload'
import { appStoreUrl } from './lib/iphone'
import { allocate } from './settle'
import { pages } from './pages'
import './napoli.css'
import { stories } from './seasons'
import { moments } from './napoli-day'
import './seasons.css'
// The art is purely decorative. Reserve its CSS box from the first paint,
// then request the background sheets shortly before they come into view.
function useArtwork() {
  const section = useRef(null)
  useEffect(() => {
    const node = section.current
    if (!window.IntersectionObserver) {
      node.dataset.near = ''
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      node.dataset.near = ''
      observer.disconnect()
    }, { rootMargin: '320px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return section
}

const friends = ['Du', 'Mia', 'Leo', 'Nina']
const useWords = () => {
  const { lang } = useLang()
  return (a, b) => (lang === 'de' ? a : b)
}
function Souvenir({ n, cls = '' }) {
  return <span aria-hidden="true" className={'souvenir quadrant q' + n + ' ' + cls} />
}
function Pic({ n }) {
  return <div aria-hidden="true" className={'photo quadrant q' + n} />
}
function Phone({ scene, bill, update }) {
  const w = useWords(),
    people = [w('Du', 'You'), ...friends.slice(1)]
  const m = moments[scene]
  const { included, payer, done } = bill
  const currency = new Intl.NumberFormat(w('de-DE', 'en-IE'), {
    style: 'currency',
    currency: 'EUR',
  })
  const money = (n) => currency.format(n / 100)
  const parts = allocate(
    m.sum,
    people.map((_, i) => Number(included.includes(i))),
  )
  const toggle = (i) =>
    update({ included: included.includes(i) ? included.filter((j) => i !== j) : [...included, i] })
  return (
    <div
      className="mobile"
      role="group"
      aria-label={w('Interaktive App-Demo', 'Interactive app demo')}
    >
      <img loading="lazy" decoding="async" className="napoli-bezel" src="/iphone-frame.svg" alt="" />
      <div className="glass">
        <div className="status">
          <b>{m.time}</b>
          <span>
            <Signal />
            <Wifi />
            <BatteryFull />
          </span>
        </div>
        <div className="appview" key={scene + ':' + done}>
          <div className="apptop">
            <img alt="Equa" src="/responsive/wordmark.webp" width="400" height="131" />
            <span>
              <MapPin /> Napoli
            </span>
          </div>
          <div className="expense">
            <Pic n={scene} />
            <div>
              <span>{m.title}</span>
              <b>{money(m.sum)}</b>
            </div>
          </div>
          <label className="payer">
            {w('Bezahlt von', 'Paid by')}
            <span>
              {payer === 0 ? w('Dir', 'You') : people[payer]}
              {!done && <ChevronDown />}
            </span>
            {!done && (
              <select
                value={payer}
                aria-label={w('Bezahlt von', 'Paid by')}
                onChange={(e) => update({ payer: +e.target.value })}
              >
                {people.map((p, i) => (
                  <option key={i} value={i}>
                    {p}
                  </option>
                ))}
              </select>
            )}
          </label>
          <div className="apphead">
            {done ? w('Wer zahlt wem?', 'Who owes whom?') : w('Wer war dabei?', 'Who joined?')}{' '}
            <span>{done ? <Check /> : included.length + ' / 4'}</span>
          </div>
          <div className="napoli-people" aria-live="polite">
            {people.map((p, i) => {
              const on = included.includes(i),
                label =
                  i === payer
                    ? i === 0
                      ? w('bekommst zurück', 'get back')
                      : w('bekommt zurück', 'gets back')
                    : on
                      ? (i === 0 ? w('zahlst an ', 'pay ') : w('zahlt an ', 'pays ')) +
                        (payer ? people[payer] : w('dich', 'you'))
                      : w('nicht beteiligt', 'not included')
              const content = (
                <>
                  <span aria-hidden="true" className={'avatar a' + i}>
                    {p[0]}
                  </span>
                  <span className="name">
                    {p}
                    {done && <small>{label}</small>}
                  </span>
                  <b>
                    {!done && !on ? '—' : money(done && payer === i ? m.sum - parts[i] : parts[i])}
                  </b>
                  {!done && <span className="tick">{on && <Check />}</span>}
                </>
              )
              return done ? (
                <div className={'person ' + (i === payer ? 'receive' : '')} key={i}>
                  {content}
                </div>
              ) : (
                <button
                  className="person"
                  key={i}
                  aria-pressed={on}
                  disabled={on && included.length === 1}
                  onClick={() => toggle(i)}
                >
                  {content}
                </button>
              )
            })}
          </div>
        </div>
        <button className="divide" onClick={() => update({ done: !done })}>
          {done ? w('Ändern', 'Edit split') : w('Aufteilen', 'Split bill')}
          {done ? <RotateCcw /> : <ArrowRight />}
        </button>
      </div>
    </div>
  )
}
function Diary() {
  const art = useArtwork()
  const [n, set] = useState(0),
    w = useWords(),
    m = moments[n]
  const [bills, save] = useState(() =>
    moments.map((item) => ({ included: item.group, payer: item.paid, done: false })),
  )
  const bill = bills[n],
    { payer, included } = bill
  const update = (change) => save((old) => old.map((b, i) => (i === n ? { ...b, ...change } : b)))
  const changed =
    payer !== m.paid ||
    included.length !== m.group.length ||
    included.some((i) => !m.group.includes(i))
  const names = included
    .slice()
    .sort()
    .map((i) => (i ? friends[i] : w('dich', 'you')))
  const list = new Intl.ListFormat(w('de', 'en')).format(names)
  const caption = changed
    ? (payer ? friends[payer] + w(' hat bezahlt.', ' paid.') : w('Du hast bezahlt.', 'You paid.')) +
      w(' Für ', ' For ') +
      list +
      '.'
    : w(...m.caption)
  return (
    <section ref={art} className="diary" id="features">
      <div className="diaryText">
        <Souvenir n={n} cls="ministicker" />
        <p className="eyebrow">
          <MapPin size={16} /> Napoli, Italia
        </p>
        <h2>
          {w('Ein Tag in', 'A day in')} <em>{w('Neapel.', 'Naples.')}</em>
        </h2>
        <p className="lead">
          {w(
            'Vier Freunde, drei Rechnungen. Wähl einen Moment und teil die Kosten direkt im Handy.',
            'Four friends, three bills. Pick a moment and split the cost right on the phone.',
          )}
        </p>
        <div className="chapters">
          {moments.map((item, k) => (
            <button key={k} aria-pressed={n === k} onClick={() => set(k)}>
              <time>{item.time}</time>
              {w(...item.name)}
              <ArrowRight />
            </button>
          ))}
        </div>
      </div>
      <div className="deviceArea">
        <Phone scene={n} key={n} bill={bill} update={update} />
      </div>
      <div className="album" aria-live="polite">
        <div className="print backprint">
          <Pic n={3} />
        </div>
        <figure key={n} className="print activeprint">
          <Pic n={n} />
          <figcaption>
            <em>{m.place}</em>
            <span>{m.time}</span>
          </figcaption>
          <Souvenir n={n} />
        </figure>
        <p>{caption}</p>
        <button className="textlink" onClick={() => set((n + 1) % 3)}>
          {n === 2
            ? w('Zum Frühstück', 'Back to breakfast')
            : w('Weiter ', 'Next up, ') +
              (n === 0 ? w('zur Bootstour', 'boat trip') : w('zum Abendessen', 'dinner'))}{' '}
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  )
}
function Chat({ n }) {
  const { root } = useLang()
  const w = useWords()
  const [choice, answer] = useState(null)
  const m = stories[n]
  const { title, intro, messages, replies, answers } = m.chat
  const [calculator, de, en] = m.calculator
  const [line, em] = w(...title)
  return (
    <>
      <div className="question">
        <p className="eyebrow">
          <MapPin size={16} /> {w(...m.city)} · {m.time}
        </p>
        <h2>
          {line}
          <br />
          <em>{em}</em>
        </h2>
        <p className="lead">
          {w(...intro)}{' '}
          <a href={root + calculator + '/#tool'}><u>{w(de, en)}</u> ↗</a>
        </p>
      </div>
      <div className="thread">
        <Souvenir n={n} cls="chatpizza" />
        {messages.map(([name, de, en], i) => (
          <div className={'bubble b' + (i + 1)} key={name}>
            <b>{name}</b>
            {w(de, en)}
            <time>{m.time.slice(0, 3) + String(Number(m.time.slice(3)) + i).padStart(2, '0')}</time>
          </div>
        ))}
        <div className="reply" aria-live="polite">
          {choice === null ? (
            <>
              <small>{w('Deine Antwort', 'Your reply')}</small>
              <div>
                {replies.map((reply, i) => (
                  <button key={i} onClick={() => answer(i)}>
                    {w(...reply)}
                    <Send size={15} />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="bubble outgoing">
                {w(...replies[choice])}
                <Check size={17} />
              </div>
              <p>
                {w(...answers[choice])}{' '}
                <button
                  onClick={() => answer(null)}
                  aria-label={w('Antwort ändern', 'Change answer')}
                >
                  <RotateCcw size={17} />
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </>
  )
}
function Post() {
  const art = useArtwork()
  const w = useWords(),
    { t } = useLang(),
    [n, set] = useState(0),
    idx = [1, 0, 2][n],
    item = t.testimonials.items[idx]
  const scenes = ['/flat-story.webp', '/coast-story.webp', '/shop-story.webp'],
    locations = [
      w('Aus der WG', 'From the flat'),
      w('Aus dem Urlaub', 'From the trip'),
      w('Vom Wochenmarkt', 'From the market'),
    ]
  return (
    <section ref={art} className="letters" id="testimonials">
      <div className="postHeading">
        <h2>
          {w('Post für', 'Mail for')} <em>Equa.</em>
        </h2>
        <div className="paging">
          <button
            aria-label={w('Vorherige Karte', 'Previous card')}
            onClick={() => set((n + 2) % 3)}
          >
            <ArrowLeft />
          </button>
          <small>0{n + 1} / 03</small>
          <button aria-label={w('Nächste Karte', 'Next card')} onClick={() => set((n + 1) % 3)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="napoli-postcard" aria-live="polite">
        <div className="print cardfront" key={'f' + n}>
          <img loading="lazy" decoding="async" src={scenes[idx]} alt="" />
          <span>{w('Symbolfoto', 'Illustrative photo')}</span>
        </div>
        <div className="cardback" key={n}>
          <div className="posttop">
            <span className="eyebrow">{locations[idx]}</span>
            <Souvenir n={[0, 3, 0][idx]} />
            <svg aria-hidden="true" viewBox="0 0 120 50">
              {[8, 17, 26, 35].map((y) => (
                <path
                  key={y}
                  d={'M0 ' + y + 'q15 -9 30 0t30 0t30 0t30 0'}
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.6"
                />
              ))}
            </svg>
          </div>
          <blockquote>{w('„', '“') + item.quote + w('“', '”')}</blockquote>
          <em>{item.name}</em>
        </div>
      </div>
    </section>
  )
}
function FAQ() {
  const { root } = useLang()
  const w = useWords()
  const items = [
    [
      w('Was ist Equa?', 'What is Equa?'),
      w(
        'Mit Equa teilst du gemeinsame Ausgaben mit Freunden, zu zweit oder in der WG. Du trägst ein, wer bezahlt hat und wer dabei war. Equa zeigt dir, wer wem noch Geld schuldet. Ihr überweist das Geld selbst.',
        'Equa helps friends, couples and flatmates split expenses. Enter who paid and who shared each cost. Equa shows who owes whom, and you make the payments yourselves.',
      ),
      '#features',
      w('Ein Beispiel aus Neapel', 'See the Naples example'),
    ],
    [
      w('Wie teilen wir das Essen, wenn nur manche Wein hatten?', 'How do we split dinner if only some of us had wine?'),
      w(
        'Trage den Wein getrennt ein und wähle nur die Gäste aus, die ihn getrunken haben. Ein gemeinsames Gericht könnt ihr zu sechst teilen. Das Trinkgeld verteilt der Rechner anteilig.',
        'Enter the wine separately and select just the people who drank it. All six of you can still share a dish. The calculator divides the tip in proportion to each guest’s share.',
      ),
      root + 'restaurant/',
      w('Restaurantrechnung teilen', 'Split a restaurant bill'),
    ],
    [
      w('Kann ich Ausgaben ohne App und Konto teilen?', 'Can I split expenses without an app or account?'),
      w(
        'Ja. Auf useequa.com rechnet eine Person für alle kostenlos im Browser ab. Kopiere das Ergebnis oder teile es als Nachricht, bevor du den Tab schließt.',
        'Yes. One person can settle the group’s expenses for free at useequa.com. Copy the result or share it as a message before you close the tab.',
      ),
      root + 'rechner/',
      w('Gruppenrechner öffnen', 'Open the group calculator'),
    ],
    [
      w('Wie teilen wir Einkäufe in der WG?', 'How do we split groceries between flatmates?'),
      w(
        'Fasse zusammen, was alle nutzen. Was nur einer Person gehört, trägst du separat ein. So können alle das Waschmittel teilen, während Ben sein Shampoo selbst zahlt.',
        'Group the items everyone uses and enter personal purchases separately. That way everyone shares the detergent and Ben covers his own shampoo.',
      ),
      root + 'einkauf-teilen/',
      w('WG-Einkauf aufteilen', 'Split a grocery receipt'),
    ],
    [
      appStoreUrl
        ? w('Wo kann ich die App laden?', 'Where can I download Equa?')
        : w('Wann kann ich die App laden?', 'When can I download Equa?'),
      appStoreUrl
        ? w('Equa gibt es für dein iPhone im App Store.', 'Get Equa for iPhone on the App Store.')
        : w(
            'Equa kommt zuerst fürs iPhone. Einen festen Starttermin gibt es noch nicht.',
            'Equa is coming to iPhone first. We don’t have a release date yet.',
          ),
      appStoreUrl || '#download',
      appStoreUrl ? w('Jetzt laden', 'Download now') : w('Equa für iPhone', 'Equa for iPhone'),
    ],
  ]
  return (
    <section className="napoli-questions">
      <h2>
        {w('Noch', 'Any')} <em>{w('Fragen?', 'questions?')}</em>
      </h2>
      <div>
        {items.map(([q, a, url, cta], i) => (
          <details key={i} name="faq">
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
            <a className="textlink" href={url}>
              {cta}
              <ArrowUpRight size={17} />
            </a>
            {i === 2 && (
              <nav
                aria-label={w('Rechner, Ratgeber und Filme', 'Calculators, guides and films')}
                className="topic-links"
              >
                {Object.keys(pages)
                  .filter(
                    (id) =>
                      ![
                        'reisen',
                        'paare',
                        'wg',
                        'restaurant',
                        'ueber-uns',
                        'hilfe',
                        'rechner',
                        'miete',
                        'pro',
                        'datenschutz',
                        'impressum',
                      ].includes(id),
                  )
                  .map((id) => (
                    <a key={id} href={root + id + '/'}>
                      {w(...pages[id][0])}
                    </a>
                  ))}
              </nav>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
function Download({ n }) {
  const art = useArtwork()
  const w = useWords()
  const { t } = useLang()
  return (
    <section ref={art} id="download" className="napoli-invitation">
      <div>
        <h2 className="iphone-heading">
          {t.iphone.heading} <em>{t.iphone.device}</em>
        </h2>
        <p className="lead">{appStoreUrl ? t.iphone.live : t.iphone.description}</p>
        <IPhoneDownload />
      </div>
      <div className="print sendoff">
        <Pic n={n} />
        <em>{w(...stories[n].greeting)}</em>
        <Souvenir n={n} />
      </div>
    </section>
  )
}
export function HomeFooter({ brand }) {
  const { root } = useLang()
  const w = useWords()
  const links = [
    [
      w('Entdecken', 'Explore'),
      ['#features', w('Die App', 'The app')],
      ['reisen', w('Reisekosten', 'Trip expenses')],
      ['restaurant', w('Restaurantrechnung', 'Restaurant bill')],
      ['wg', w('WG-Kosten', 'Household bills')],
      ['paare', w('Paare', 'Couples')],
    ],
    [
      'Equa',
      ['ueber-uns', w('Über uns', 'About us')],
      ['hilfe', w('Hilfe', 'Help')],
      ['rechner', w('Gruppenrechner', 'Group calculator')],
      ['miete', w('Miete teilen', 'Split rent')],
      ['pro', 'Equa Pro'],
    ],
    [
      w('Kontakt', 'Contact'),
      ['mailto:info@useequa.com', 'info@useequa.com'],
      ['https://www.instagram.com/use.equa/', 'Instagram'],
      ['https://www.linkedin.com/company/equaappsplitpaydone/', 'LinkedIn'],
    ],
  ]
  return (
    <footer className="end">
      <div className="sitemap">
        <div>
          {brand}
          <em>Split. Pay. Done.</em>
        </div>
        {links.map(([title, ...items]) => (
          <div key={title}>
            <b>{title}</b>
            {items.map(([url, label]) => (
              <a key={url} href={/^(https|#|mailto)/.test(url) ? url : root + url + '/'}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="legal">
        <span>© Equa</span>
        <a href={root + 'impressum/'}>{w('Impressum', 'Legal notice')}</a>
        <a href={root + 'datenschutz/'}>{w('Datenschutz', 'Privacy')}</a>
        <a className="up" aria-label={w('Nach oben', 'To the top')} href="#top">
          <ArrowUp size={21} />
        </a>
      </div>
    </footer>
  )
}

export function Seasons({ selected, select }) {
  const art = useArtwork()
  return (
    <>
      <Diary />
      <div className={'year season-' + stories[selected].sign}>
        <Cinema selected={selected} select={select} />
        <section ref={art} id="how-it-works" className="evening" tabIndex={-1}>
          <Chat key={selected} n={selected} />
        </section>
        <Post />
        <FAQ />
        <Download n={selected} />
      </div>
    </>
  )
}
