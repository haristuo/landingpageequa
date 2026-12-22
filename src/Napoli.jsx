import { Cinema } from './Cinema'
import { useState, useRef } from 'react'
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
  Mail,
  X,
} from 'lucide-react'
import { useLang } from './LanguageContext'
import { WaitlistSignup } from './components/WaitlistSignup'
import { allocate } from './settle'
import { pages } from './pages'
import './napoli.css'
const root = '/'
const moments = [
  {
    time: '08:30',
    name: ['Frühstück', 'Breakfast'],
    place: 'Caffè a Napoli',
    title: 'Caffè & Cornetti',
    sum: 1800,
    paid: 1,
    group: [0, 1, 2, 3],
    caption: [
      'Vier Cappuccini und ein paar Cornetti. Mia legt aus.',
      'Four cappuccinos and a few cornetti. Mia pays.',
    ],
  },
  {
    time: '14:00',
    name: ['Bootstour', 'Boat trip'],
    place: 'Golfo di Napoli',
    title: 'Barca',
    sum: 9600,
    paid: 0,
    group: [0, 1, 3],
    caption: [
      'Leo bleibt am Strand. Du zahlst das Boot für drei.',
      'Leo stays on the beach. You pay for the three of you.',
    ],
  },
  {
    time: '21:15',
    name: ['Abendessen', 'Dinner'],
    place: 'Pizza a Chiaia',
    title: 'Pizza',
    sum: 8250,
    paid: 3,
    group: [0, 1, 2, 3],
    caption: [
      'Alle wieder am Tisch. Diesmal zahlt Nina die Pizza.',
      'Back together at the table. Nina gets the pizza.',
    ],
  },
]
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
      <img className="napoli-bezel" src="/iphone-frame.svg" alt="" />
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
            <img alt="Equa" src="/equa-wordmark.png" />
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
    <section className="diary" id="features">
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
function Chat() {
  const w = useWords(),
    [choice, answer] = useState(null)
  return (
    <section id="how-it-works" className="evening">
      <div className="question">
        <p className="eyebrow">
          <span className="liveDot" /> Napoli · 23:07
        </p>
        <h2>
          {w('Wer hatte', 'Who had')}
          <br />
          <em>{w('den Wein?', 'the wine?')}</em>
        </h2>
        <p className="lead">
          {w(
            'Die Pizza teilt ihr zu viert. Den Wein nur mit denen, die mitgetrunken haben. Wer war’s?',
            'Four of you shared the pizza. The wine is just for those who had a glass. Who was it?',
          )}
        </p>
      </div>
      <div className="thread">
        <Souvenir n={2} cls="chatpizza" />
        <div className="bubble b1">
          <b>Nina</b>
          {w('Der Wein war extra. 18 €.', 'Wine was €18 extra.')}
          <time>23:07</time>
        </div>
        <div className="bubble b2">
          <b>Mia</b>
          {w('Ein Glas war meins 🙋🏻‍♀️', 'One glass was mine 🙋🏻‍♀️')}
          <time>23:08</time>
        </div>
        <div className="bubble b3">
          <b>Leo</b>
          {w('Ich hatte nur Wasser!', 'Just water for me!')}
          <time>23:08</time>
        </div>
        <div className="reply" aria-live="polite">
          {choice === null ? (
            <>
              <small>{w('Deine Antwort', 'Your reply')}</small>
              <div>
                {[w('Mia und ich', 'Mia and me'), w('Wir beide und Nina', 'Us two and Nina')].map(
                  (x, i) => (
                    <button key={x} onClick={() => answer(i)}>
                      {x}
                      <Send size={15} />
                    </button>
                  ),
                )}
              </div>
            </>
          ) : (
            <>
              <div className="bubble outgoing">
                {choice
                  ? w('Wir beide und Nina', 'Us two and Nina')
                  : w('Mia und ich', 'Mia and me')}
                <Check size={17} />
              </div>
              <p>
                {choice
                  ? w('Je 6 € für dich, Mia und Nina.', '€6 each for you, Mia and Nina.')
                  : w('Je 9 € für dich und Mia.', '€9 each for you and Mia.')}{' '}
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
    </section>
  )
}
function Post() {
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
    <section className="letters" id="testimonials">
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
          <img loading="lazy" src={scenes[idx]} alt="" />
          <span>{w('Symbolfoto', 'Illustrative photo')}</span>
        </div>
        <div className="cardback" key={n}>
          <div className="posttop">
            <span className="eyebrow">{locations[idx]}</span>
            <Souvenir n={3} />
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
  const w = useWords()
  const items = [
    [
      w('Wie teilen wir unsere erste Rechnung?', 'How do we split our first bill?'),
      w(
        'Erstelle eine Gruppe, lade deine Freunde ein und trage die Ausgabe ein. Wähle aus, wer bezahlt hat und wer sich beteiligt. Equa zeigt euch die Anteile.',
        'Create a group, invite friends and enter the bill. Pick who paid and who took part. Equa shows each person’s share.',
      ),
      '#features',
      w('Im Handy ausprobieren', 'Try the demo'),
    ],
    [
      w('Geht das auch für unsere WG?', 'Can we use it for our flat?'),
      w(
        'Ja. Miete, Strom und Einkäufe könnt ihr in einer Gruppe festhalten. Beim Einkauf für zwei lässt du die anderen einfach raus.',
        'Yes. Keep rent, utilities and groceries in one group. For a grocery run for two, just leave your other flatmates out.',
      ),
      root + 'wg/',
      w('Equa für WGs', 'Equa for flatmates'),
    ],
    [
      w('Kann ich schon etwas aufteilen?', 'Can I split something today?'),
      w(
        'Mit dem Rechner auf unserer Website kannst du eine Rechnung auch ohne die App aufteilen.',
        'You can use the calculator on our website to split a bill without the app.',
      ),
      root + 'rechner/',
      w('Rechner öffnen', 'Open calculator'),
    ],
    [
      w('Wann kann ich die App laden?', 'When can I download Equa?'),
      w(
        'Equa startet auf dem iPhone. Über die Warteliste erfährst du per E-Mail, sobald du loslegen kannst.',
        'Equa launches on iPhone. Join the waitlist for an email when it’s ready.',
      ),
      '#waitlist',
      w('Zur Warteliste', 'Join the waitlist'),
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
                aria-label={w('Weitere Rechner und Vergleiche', 'More calculators and comparisons')}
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
                    <a key={id} href={'/' + id + '/'}>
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
function Join() {
  const w = useWords(),
    dialog = useRef(null)
  function openSignup() {
    dialog.current.showModal()
    dialog.current.querySelector('input[type=email]')?.focus()
  }
  return (
    <section id="waitlist" className="napoli-invitation">
      <div>
        <p className="eyebrow">
          <Mail size={17} />
          {w('Bald für iOS', 'Coming to iOS')}
        </p>
        <h2>
          {w('Komm', 'Come')} <em>{w('mit.', 'along.')}</em>
        </h2>
        <p className="lead">
          {w(
            'Wir schreiben dir, sobald Equa fürs iPhone da ist.',
            'We’ll email you when Equa is ready for iPhone.',
          )}
        </p>
        <button className="pill dark" aria-haspopup="dialog" onClick={openSignup}>
          {w('Auf die Warteliste', 'Join the waitlist')}
          <ArrowUpRight size={20} />
        </button>
      </div>
      <dialog className="napoli-dialog" ref={dialog} aria-labelledby="signup-title">
        <button
          className="dialog-close"
          aria-label={w('Schließen', 'Close')}
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <p className="eyebrow">
          <Mail size={17} />
          {w('Bald für iOS', 'Coming to iOS')}
        </p>
        <h2 id="signup-title">
          {w('Komm', 'Come')} <em>{w('mit.', 'along.')}</em>
        </h2>
        <WaitlistSignup />
        <a className="privacy-link" href="/datenschutz/">
          {w('Datenschutz & Widerruf', 'Privacy & withdrawal')}
        </a>
      </dialog>
      <div className="print sendoff">
        <Pic n={3} />
        <em>A presto!</em>
        <Souvenir n={1} />
      </div>
    </section>
  )
}
export function HomeFooter({ brand }) {
  const w = useWords()
  const links = [
    [
      w('Entdecken', 'Explore'),
      ['#features', w('Die App', 'The app')],
      ['reisen', w('Reisen', 'Trips')],
      ['restaurant', w('Restaurant', 'Dining')],
      ['wg', w('Wohngemeinschaft', 'Flatmates')],
      ['paare', w('Paare', 'Couples')],
    ],
    [
      'Equa',
      ['ueber-uns', w('Über uns', 'About us')],
      ['hilfe', w('Hilfe', 'Help')],
      ['rechner', w('Rechner', 'Calculator')],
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

export function Napoli() {
  return (
    <>
      <Diary />
      <Cinema />
      <Chat />
      <Post />
      <FAQ />
      <Join />
    </>
  )
}
