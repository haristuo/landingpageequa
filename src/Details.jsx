import { legalContacts } from './legalContacts'
import { Film } from './Film'
import { films } from './films'
import { Press } from './Press'
import { SpecialCalculator } from './SpecialCalculator'
import { Reading } from './Reading'
import { library, readingGroups, furtherReading } from './library'
import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from './LanguageContext'
import { guides } from './guides'
import { pages, sections, topics } from './pages'
import { Calculator } from './Calculator'
import { calculatorAnswers } from './calculatorAnswers'

const faq = [
  [
    'guests',
    'Brauchen alle ein Konto oder die App?',
    'Does everyone need an account or the app?',
    'Nein. Eine Person kann die ganze Gruppe kostenlos im Browser abrechnen und das Ergebnis teilen. Niemand muss sich dafür anmelden. Die iPhone-App ist in Entwicklung. Für Android gibt es noch keinen Starttermin.',
    'No. One person can enter the group’s expenses in a browser and share the result for free. Nobody needs to sign up. The iPhone app is in development. There’s no release date for Android yet.',
  ],
  [
    'start',
    'Wie starte ich meine eigene Gruppe?',
    'How do I start a group?',
    'Wähle „Leer starten“, gib die Namen ein und erfasse je Ausgabe den Betrag und die Person, die vorgestreckt hat. Tippe auf einen Namen unter „Für“, um ihn auszuschließen.',
    'Choose “Start blank”, enter names, then enter an amount and payer for each item. Tap a name under “For” to exclude them.',
  ],
  [
    'payments',
    'Überweist Equa das Geld für mich?',
    'Does Equa transfer money for me?',
    'Nein. Der Rechner zeigt, wer wem noch Geld schuldet. Weil Equa alle Auslagen verrechnet, kann die Person, der du Geld überweist, eine andere sein als die, die dein Essen bezahlt hat.',
    'No. The calculator shows who should pay whom. You make the payments yourselves. Equa combines all expenses, so you might repay a different friend from the one who covered your meal.',
  ],
  [
    'rounding',
    'Wo bleibt der letzte Cent?',
    'Where does the extra cent go?',
    'Bei 10 € für drei Personen sind es 3,34 €, 3,33 € und 3,33 €. Bei gleichem Rest erhält die erste Person in der Liste den zusätzlichen Cent auf ihren Anteil.',
    'Splitting €10 three ways gives €3.34, €3.33 and €3.33. Ties are settled in list order.',
  ],
  [
    'edit',
    'Kann meine Gruppe mitbearbeiten?',
    'Can others edit the split?',
    'Nur du bearbeitest die Rechnung in diesem Tab. Kopiere oder teile das Ergebnis vor dem Schließen. Die Empfänger sehen eine Textnachricht.',
    'Only you edit the split in this tab. Copy or share before closing. Recipients receive a text summary.',
  ],
  [
    'save',
    'Wie sichere ich das Ergebnis?',
    'How do I keep a copy of the result?',
    'Kopiere die Abrechnung vor dem Schließen des Tabs in eine Notiz oder teile sie als Nachricht. Der Rechner speichert keine Gruppenliste. Wer den Text bekommt, sieht die Namen und Beträge.',
    'Copy the result into a note or share it as a message before closing the tab. The calculator doesn’t save a group ledger. Anyone who receives the summary can see the names and amounts.',
  ],
  [
    'items',
    'Wie teile ich ein Gericht nur mit einem Teil der Gruppe?',
    'How do I split a dish between just a few people?',
    'Lege für das Gericht einen eigenen Posten an. Lass unter „Für“ nur die Namen der Gäste ausgewählt, die es bestellt haben. Unter „Bezahlt von“ bleibt die Person, die die Rechnung übernommen hat.',
    'Add the dish as a separate item. Under “For”, select only the guests who ordered it. Under “Paid by”, keep the person who covered the bill.',
  ],
  [
    'email',
    'Wie melde ich mich ab?',
    'How do I unsubscribe?',
    'Schreib von deiner eingetragenen Adresse an info@useequa.com und sag uns, ob du die Startinfo, die Produktupdates oder beides abbestellen möchtest.',
    'Email info@useequa.com from your registered address and tell us whether you want to stop the launch email, product updates or both.',
  ],
]
function WorkedExample({ example, l, id }) {
  const { root } = useLang()
  return (
    <article className="reading">
      <h2>{example.question[l]}</h2>
      <p>{example.answer[l]}</p>
      {id === 'reisen' && (
        <p>
          {l ? 'Did someone arrive later? ' : 'Jemand ist später angereist? '}
          <a href={root + 'ferienhaus-kosten/'}>
            {l ? 'Split the rental by night' : 'Teile die Ferienhauskosten nach Nächten'}
          </a>
          {l ? '. If passengers changed, ' : '. Bei wechselnden Mitfahrern kannst du die '}
          <a href={root + 'spritkosten-teilen/'}>
            {l ? 'split fuel costs by leg' : 'Spritkosten pro Etappe aufteilen'}
          </a>.
        </p>
      )}
      {id === 'restaurant' && (
        <p>
          <a href={root + 'hilfe/#items'}>
            {l ? 'How to select guests for each dish' : 'Gäste pro Gericht auswählen'}
          </a>
          {' · '}
          <a href={root + 'hilfe/#rounding'}>
            {l ? 'How rounding works' : 'Restcent verteilen'}
          </a>
        </p>
      )}
      <details>
        <summary>{example.followUp.question[l]}</summary>
        <p>{example.followUp.answer[l]}</p>
      </details>
    </article>
  )
}

const relatedPages = {
  'splitwise-alternative': ['restaurant', 'taxi-teilen', 'rechner'],
  'tricount-alternative': ['reisen', 'ferienhaus-kosten', 'spritkosten-teilen'],
  'ueber-uns': ['equa-split', 'reisen', 'wg'],
  presse: ['ferienhaus-aufteilen', 'personennaechte', 'miete'],
  pro: ['restaurant', 'einkauf-teilen', 'brunch'],
  hilfe: ['rechner', 'restaurant', 'miete'],
}
export function Directory() {
  const { root, lang } = useLang()
  const l = Number(lang === 'en')
  return (
    <nav className="directory" aria-label={l ? 'All pages' : 'Alle Seiten'}>
      {sections.map(([name, links]) => (
        <div key={name[0]}>
          <h3>{name[l]}</h3>
          {links.map((k) => (
            <a key={k} href={root + k + '/'}>
              {pages[k][0][l]}
            </a>
          ))}
        </div>
      ))}
      <details className="more-guides">
        <summary>{l ? 'More calculators by topic' : 'Weitere Rechner nach Thema'}</summary>
        <div>
          {topics.map(([title, ids]) => (
            <div key={title[0]}>
              <h3>{title[l]}</h3>
              {ids
                .filter((id) => guides[id] || library[id]?.kind === 'tool')
                .map((id) => (
                  <a key={id} href={root + id + '/'}>
                    {pages[id][0][l]}
                  </a>
                ))}
            </div>
          ))}
        </div>
      </details>
      <details className="more-guides">
        <summary>{l ? 'Guides and comparisons' : 'Ratgeber und Vergleiche'}</summary>
        <div>
          {readingGroups.map(([heading, ids]) => (
            <div key={heading[0]}>
              <h3>{heading[l]}</h3>
              {ids.map(key => <a key={key} href={root + key + '/'}>{pages[key][0][l]}</a>)}
            </div>
          ))}
        </div>
      </details>
      <details className="more-guides">
        <summary>{l ? 'Equa short films' : 'Equa Kurzfilme'}</summary>
        <div>
          {Object.values(films).map(f => (
            <a key={f.slug} href={root + f.slug + '/'}>{f.label[l]}</a>
          ))}
        </div>
      </details>
    </nav>
  )
}
function Legal({ privacy, de }) {
  const contact = legalContacts[privacy ? 'datenschutz' : 'impressum']
  const t = (a, b) => (de ? a : b)
  return (
    <article className="reading">
      <h2>{privacy ? t('Verantwortlicher', 'Controller') : t('Anbieter', 'Provider')}</h2>
      <address>
        <span data-nosnippet="">
          {contact.name}
          <br />
          {contact.street}<br />
          {contact.city} · {t('Deutschland', 'Germany')}
        </span>
        <br />
        <a href="mailto:info@useequa.com">info@useequa.com</a>
      </address>
      {privacy && (
        <>
          <h2>{t('Besuch der Website', 'Visiting the site')}</h2>
          <p>
            {t(
              'Vercel stellt diese Website bereit und verarbeitet dafür technische Anfragedaten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browserinformationen. Dies dient der Auslieferung, Fehleranalyse und Sicherheit der Website. Grundlage ist unser berechtigtes Interesse an einem stabilen, sicheren Betrieb nach Art. 6 Abs. 1 lit. f DSGVO. Technische Daten werden nur so lange benötigt, wie es für Betrieb und Aufklärung von Störungen erforderlich ist.',
              'Vercel hosts this site and processes technical requests including IP address, time, requested page and browser information. Our legitimate interest in reliable, secure delivery and troubleshooting is the basis under GDPR Art. 6(1)(f). Technical data is needed only for operations and resolving incidents.',
            )}
          </p>
          <h2 id="statistik">{t('Freiwillige Statistik', 'Optional analytics')}</h2>
          <p>
            {t(
              'Nur mit deiner Einwilligung zählen wir Besuche auf öffentlichen Seiten mit Vercel Web Analytics. Vercel verarbeitet technische Anfragedaten, Seite, Herkunft, ungefähre Region sowie Browser und Gerät. Eine aus Anfragedaten berechnete Kennung unterscheidet Besuche für bis zu 24 Stunden. Der Bericht umfasst bis zu einen Monat. Konto- und Einladungslinks sind ausgeschlossen.',
              'Only with your consent do we measure visits to public pages using Vercel Web Analytics. Vercel processes technical request data, page, referral source, approximate region, browser and device. An identifier derived from request data distinguishes visits for up to 24 hours. Reports cover up to one month. Account and invitation links are excluded.',
            )}
          </p>
          <p>
            {t(
              'Bei eigener Eingabe zählen wir mit Supabase den Start, ein gültiges Ergebnis und den Klick auf Teilen, Kopieren oder WhatsApp. Die Tabelle enthält nur Tageszahlen je Rechner, Sprache und Aktion. Der Dienst verarbeitet für die Verbindung technische Daten wie die IP-Adresse. Wir senden weder Namen noch Beträge, Texte oder Ergebnisse an die Statistik.',
              'When you enter your own data we count starts, valid results and clicks on Share, Copy or WhatsApp using Supabase. The table stores only daily counts by calculator, language and action. The service processes technical data such as your IP address to handle the connection. We never send names, amounts, text or results to analytics.',
            )}
          </p>
          <p>
            {t(
              'Die Statistik hilft uns, die Website zu verbessern. Deine Wahl wird in diesem Browser gespeichert, bis du sie änderst oder die Websitedaten löschst. Du kannst unten auf jeder öffentlichen Seite ablehnen oder deine Einwilligung für die Zukunft widerrufen. Alle Rechner funktionieren auch ohne Einwilligung.',
              'Analytics help us improve the website. Your choice stays in this browser until you change it or clear site data. Decline or withdraw consent for future visits at the bottom of any public page. All calculators work without consent.',
            )}{' '}
            <a href="#statistics">{t('Zur Auswahl', 'Your choice')}</a>
          </p>
          <h2>{t('Rechner und lokaler Speicher', 'Calculators and local storage')}</h2>
          <p>
            {t(
              'Die Berechnung läuft in deinem Browser. Namen und Beträge werden nicht an Equa übermittelt. Beim Kopieren landet das Ergebnis in deiner Zwischenablage. Beim Klick auf WhatsApp wird die Zusammenfassung mit Namen und Beträgen an WhatsApp übergeben. Im Teilen-Menü entscheidest du, welche App die Daten erhält.',
              'Calculations stay in your browser. Equa does not receive names or amounts. Copy puts results on your clipboard. Clicking WhatsApp passes names and amounts to WhatsApp. In the share menu you choose the receiving app.',
            )}
          </p>
          <p>
            {t(
              'Dein Browser merkt sich die gewählte Sprache, bis du die Websitedaten löschst.',
              'Your browser remembers your language choice until you clear site data.',
            )}
          </p>
          <h2>{t('E-Mails zum App-Start und Produktupdates', 'Launch emails and product updates')}</h2>
          <p>
            {t(
              'Wenn du dich bereits für eine E-Mail zum iOS-Start angemeldet hast, gilt die Anmeldung erst nach Bestätigung über den 24 Stunden gültigen Link. Regelmäßige Equa-Produktupdates erhältst du nur bei gesonderter Einwilligung. Wir speichern bei Supabase deine E-Mail-Adresse, die Sprache, deine Auswahl sowie den Zeitpunkt der Anmeldung und Bestätigung. Grundlage ist Art. 6 Abs. 1 lit. a DSGVO. Die Angabe ist freiwillig und zum Erhalt der jeweiligen E-Mails erforderlich. Die Rechner funktionieren auch ohne Anmeldung.',
              'If you previously requested an iOS launch email, your signup only takes effect after confirmation through the link sent to you, valid for 24 hours. Regular Equa product updates require separate consent. Supabase stores your email address, language, selection, signup and confirmation times under GDPR Art. 6(1)(a). Providing an email is optional and necessary only to receive the requested messages.',
            )}
          </p>
          <p>
            {t(
              'Für den Versand verarbeiten wir deine E-Mail-Adresse über Brevo. Produktupdates kannst du auch über den Abmeldelink in jeder Ausgabe abbestellen. Für die Startinfo speichern wir deine Adresse bis zum Versand, für Produktupdates bis zum Widerruf. Du kannst jede Einwilligung jederzeit per E-Mail widerrufen. Die bisherige Verarbeitung bleibt rechtmäßig. Besteht kein weiterer Speichergrund, löschen wir die Daten.',
              'We use Brevo to deliver emails to your address. You can also unsubscribe from product updates using the link in each issue. We retain your address for the launch notice until it is sent and for updates until withdrawal. Withdraw either consent at any time by email without affecting past processing. We delete data once there is no further reason for retention.',
            )}
          </p>
          <h2>{t('Kontakt und Dienstleister', 'Contact and providers')}</h2>
          <p>
            {t(
              'Bei Anfragen per E-Mail verarbeiten wir über united-domains deine Adresse und Nachricht zur Beantwortung, bis die Anfrage erledigt ist, vorbehaltlich gesetzlicher Aufbewahrungspflichten. Grundlage ist unser berechtigtes Interesse an der Kommunikation nach Art. 6 Abs. 1 lit. f DSGVO. Bei internationalen Dienstleistern kann eine Verarbeitung auch außerhalb des EWR, insbesondere in den USA, stattfinden. Informationen zu Empfängern und Garantien findest du bei ',
              'Email enquiries are processed using united-domains. We use your address and message to respond until the enquiry is resolved, subject to statutory retention. Our basis is our legitimate interest in responding under GDPR Art. 6(1)(f). International providers may process data outside the EEA, including the US. See the providers for recipients and safeguards at ',
            )}
            <a href="https://vercel.com/legal/privacy-notice">Vercel</a>,{' '}
            <a href="https://supabase.com/privacy">Supabase</a>,{' '}
            <a href="https://www.brevo.com/de/legal/privacypolicy/">Brevo</a> {t('und', 'and')}{' '}
            <a href="https://www.united-domains.de/unternehmen/datenschutz/">united-domains</a>.
          </p>
          <h2>{t('Deine Rechte', 'Your rights')}</h2>
          <p>
            {t(
              'Du kannst unter den gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit verlangen. Du kannst aus Gründen deiner besonderen Situation der Verarbeitung aufgrund berechtigter Interessen widersprechen und dich bei einer Datenschutzaufsichtsbehörde beschweren.',
              'Subject to applicable conditions you may request access, correction, erasure, restriction and portability. You may object to processing based on legitimate interests for reasons relating to your situation and complain to a data protection authority.',
            )}
          </p>
          <a href="mailto:info@useequa.com">info@useequa.com</a>
        </>
      )}
    </article>
  )
}
function HelpQuestions({ t }) {
  useEffect(() => {
    const reveal = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (!target?.matches('.questions details')) return
      target.open = true
      target.scrollIntoView({ behavior: 'instant' })
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])

  return (
    <article className="reading questions">
      {faq.map(([key, q, en, a, answer]) => (
        <details key={key} id={key}>
          <summary>{t(q, en)}</summary>
          <p>{t(a, answer)}</p>
        </details>
      ))}
      <a href="mailto:info@useequa.com">info@useequa.com ↗</a>
    </article>
  )
}

export function Details({ id }) {
  const { root, lang } = useLang()
  const de = lang === 'de',
    l = Number(!de),
    t = (a, b) => (de ? a : b)
  if (Object.hasOwn(films, id)) return <Film film={films[id]} />
  const film = Object.values(films).find(f => f.story.calculator[0] === id)
  const [name, title, copy] = pages[id],
    [lead, end] = title[l].split('|')
  const entry = library[id]
  const special = entry?.kind === 'tool'
  const reading = entry?.sections
  const guide = guides[id]
  const example = calculatorAnswers[id]
  const hub = id === 'equa-split'
  const food = ['trinkgeldrechner', 'rechnung-im-restaurant', 'klusek-alternative', 'restaurant', 'brunch', 'grillabend', 'lieferdienst', 'geburtstag'].includes(id)
  const calculator = !!example || !!guide,
    legal = ['datenschutz', 'impressum'].includes(id),
    compare = !entry && id.endsWith('-alternative'),
    split = id.startsWith('splitwise'),
    pro = id === 'pro'
  const related = [
    ...(entry?.related ?? guide?.related ?? example?.related ?? relatedPages[id] ?? []),
    ...(furtherReading[id] ?? []),
    ...(film ? [film.slug] : []),
  ]
  const primary = reading && entry.related[0]
  const action = id === 'presse' ? '#material' : hub ? '#topics'
    : calculator || compare || special ? '#tool'
    : reading ? root + primary + (primary === 'equa-split' ? '/#topics' : '/#tool')
    : root + (pro ? 'restaurant/' : 'rechner/')
  const actionLabel = id === 'presse' ? t('Zum Pressematerial', 'View press materials') : hub || primary === 'equa-split' ? t('Alle Rechner', 'All calculators')
    : calculator || compare || special ? t('Jetzt rechnen', 'Calculate now')
    : pro ? t('Rechnung aufteilen', 'Split a bill')
    : t('Rechner öffnen', 'Open calculator')
  return (
    <main className="sub">
      <section
        className={
          'mast ' +
          (legal
            ? 'plain'
            : food
              ? 'dining'
              : id === 'reisen' || id === 'rechner'
                ? 'sea'
                : 'coastal')
        }
      >
        <div>
          <p className="label">
            <a href={root}>Equa</a> / {name[l]}
          </p>
          <h1>
            {lead}
            {end && <em>{end}</em>}
          </h1>
          <p className="body">{copy[l]}</p>
          {!legal && id !== 'hilfe' && (
            <a className="pill dark" href={action}>
              {actionLabel}
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </section>
      {legal ? (
        <Legal de={de} privacy={id === 'datenschutz'} />
      ) : (
        <>
          {reading && <Reading item={entry} />}
          {special && (
            <>
              <SpecialCalculator id={id} label={name[l]} />
              <WorkedExample example={entry} l={l} id={id} />
            </>
          )}
          {compare && (
            <article className="reading">
              {split ? (
                <>
                  <h2>{t('Wann reicht ein Rechner statt einer Splitwise-Gruppe?', 'When is a calculator enough for a group bill?')}</h2>
                  <p>
                    {t(
                      'Wenn eure Ausgaben feststehen, kann eine Person alles hier eintragen. Im Beispiel zahlt Liv 72 € fürs Essen zu dritt. Ben bezahlt das Taxi für sich und Ada für 18 €. Ben überweist Liv noch 15 €, Ada überweist ihr 33 €.',
                      'Once you have all the bills, one person can enter them here. In this example Liv pays €72 for dinner for three. Ben pays €18 for a taxi with Ada. Ben sends Liv €15 and Ada sends her €33.',
                    )}
                  </p>
                  <p>
                    <a href="https://www.splitwise.com/">Splitwise</a>
                    {t(
                      ' führt laufende Gruppensalden und unterstützt Aufteilungen nach Prozenten oder Anteilen. Im Equa-Gruppenrechner teilst du jeden Posten gleich unter den ausgewählten Personen. Du kannst das Ergebnis als Text verschicken.',
                      ' tracks ongoing group balances and supports splits by percentage or shares. Equa’s group calculator divides each item equally among the people you select. You can send the result as a text summary.',
                    )}
                  </p>
                  <p>
                    <a href="https://www.splitwise.com/pro">Splitwise Pro</a>
                    {t(' bietet einen Belegscan. Im ', ' offers receipt scanning. In the ')}
                    <a href={root + 'restaurant/#tool'}>
                      {t('Restaurantrechner von Equa', 'Equa restaurant bill splitter')}
                    </a>
                    {t(
                      ' trägst du Speisen und Getränke von Hand ein. Für Equa Pro ist ein Scanner geplant.',
                      ' you enter dishes and drinks by hand. Receipt scanning is planned for Equa Pro.',
                    )}
                  </p>
                </>
              ) : (
                <>
                  <h2>{t('Gemeinsam unterwegs eintragen oder am Ende abrechnen?', 'Log expenses together or settle up after the trip?')}</h2>
                  <p>
                    {'In '}
                    <a href="https://help.tricount.com/en/articles/tricount-faqs">Tricount</a>
                    {t(
                      ' kann jeder in der Gruppe eigene Ausgaben ergänzen. Auch ungleiche Anteile sind möglich. Wenn eure Belege schon vorliegen, kann eine Person sie hier in Equa abrechnen. Teilt das Ergebnis vor dem Schließen des Tabs. Es ist eine Nachricht, keine gemeinsam bearbeitbare Liste.',
                      ' everyone can add expenses along the way and assign unequal shares. If you already have the receipts, one person can enter them here in Equa. Share the result before closing the tab. Your friends receive a text summary. Only you can edit the entries in your tab.',
                    )}
                  </p>
                  <p>
                    {t(
                      'Im Beispiel zahlt Liv 150 € für die Unterkunft zu dritt. Ben legt 24 € für den Bus für sich und Ada aus. Ada kauft für alle für 36 € ein. Ben gibt Liv noch 50 €, Ada gibt ihr 38 €.',
                      'In this example Liv pays €150 for accommodation for three. Ben covers €24 in bus fares for himself and Ada. Ada buys €36 of groceries for everyone. Ben sends Liv €50 and Ada sends her €38.',
                    )}
                  </p>
                </>
              )}
              <details>
                <summary>
                  {t('Weitere Rechner ohne Anmeldung', 'Other tools without signup')}
                </summary>
                <p>
                  <a href={de ? "https://www.kittysplit.com/de" : "https://www.kittysplit.com/en"}>Kittysplit</a>
                  {t(
                    ' lässt sich ohne Registrierung nutzen. Bei ',
                    ' works without an account. With ',
                  )}
                  <a href={de ? "https://billzer.com/de" : "https://billzer.com/en"}>Billzer</a>
                  {t(
                    ' könnt ihr Ausgaben im Browser erfassen und einzelne Personen aus einer Ausgabe herausnehmen.',
                    ' you can enter expenses in the browser and exclude people from individual items.',
                  )}
                </p>
              </details>
              <p>
                <a href={root + 'hilfe/#guests'}>
                  {t('Brauchen Gäste ein Konto?', 'Do guests need an account?')}
                </a>
                {' · '}
                <a href={root + 'hilfe/#rounding'}>
                  {t('Wer zahlt den letzten Cent?', 'Who pays the extra cent?')}
                </a>
              </p>
              <small>
                {t('Anbieterangaben geprüft am ', 'Provider information checked on ')}
                <time dateTime="2026-12-22">{t('22. Dezember 2026', '22 December 2026')}</time>
              </small>
            </article>
          )}
          {hub && (
            <>
              <section className="related topics" id="topics">
                {topics.map(([heading, ids]) => (
                  <div key={heading[0]}>
                    <h2>{heading[l]}</h2>
                    {ids.map((k) => (
                      <a key={k} href={root + k + '/'}>
                        {pages[k][0][l]}
                        <ArrowUpRight size={18} />
                      </a>
                    ))}
                  </div>
                ))}
              </section>
              <section className="related topics">
                {readingGroups.map(([heading, ids]) => (
                  <div key={heading[0]}>
                    <h2>{heading[l]}</h2>
                    {ids.map(key => (
                      <a key={key} href={root + key + '/'}>
                        {pages[key][0][l]} <ArrowUpRight size={18} />
                      </a>
                    ))}
                  </div>
                ))}
                <div>
                  <h2>{t('Alternativen', 'Alternatives')}</h2>
                  {['splitwise-alternative','tricount-alternative'].map(key => (
                    <a key={key} href={root + key + '/'}>{pages[key][0][l]} <ArrowUpRight size={18} /></a>
                  ))}
                </div>
              </section>
              <article className="reading">
                <h2>{t('Welcher Rechner passt zu euch?', 'Which calculator should you use?')}</h2>
                <p>
                  {t('Für einen gemeinsamen Bon wählst du im ', 'For a single receipt, use the ')}
                  <a href={root + 'restaurant/'}>{t('Restaurantrechner', 'restaurant bill splitter')}</a>
                  {t(' die Gäste pro Gericht aus. Bei mehreren Belegen verrechnet der ', ' to assign each dish to its guests. For several receipts, the ')}
                  <a href={root + 'rechner/'}>{t('Gruppenrechner', 'group calculator')}</a>
                  {t(' alle Auslagen. Die Miete nach Zimmergröße berechnet der ', ' works out who owes whom. For bedrooms of different sizes, try the ')}
                  <a href={root + 'miete/'}>{t('WG-Mietrechner', 'rent calculator')}</a>.
                </p>
                <p>
                  {t(
                    'Kopiert die Abrechnung vor dem Schließen des Tabs. Die eingegebenen Namen und Beträge bleiben im Browser, bis ihr das Ergebnis selbst teilt.',
                    'Copy the result before closing the tab. Names and amounts stay in your browser until you share the result yourself.',
                  )}
                </p>
                <h2>{t('Wo finde ich Equa?', 'Where can I find Equa?')}</h2>
                <p>
                  {t(
                    'Die Rechner von Equa findest du auf useequa.com. Auf Instagram teilen wir Neuigkeiten zur iOS-App unter ',
                    'Use Equa on useequa.com. For news about the iOS app follow ',
                  )}
                  <a href="https://www.instagram.com/use.equa/">@use.equa</a>.
                </p>
              </article>
            </>
          )}
          {guide && <WorkedExample id={id} example={guide} l={l} />}
          {(calculator || compare) && <Calculator kind={id} />}
          {example && <WorkedExample id={id} example={example} l={l} />}
          {id === 'hilfe' && <HelpQuestions t={t} />}
          {id === 'presse' && <Press />}
          {id === 'ueber-uns' && (
            <article className="reading">
              <h2>{t('Was macht Equa?', 'What does Equa do?')}</h2>
              <p>
                {t(
                  'Am Ende einer Reise hat eine Person das Hotel bezahlt, jemand anderes die Zugtickets. Und wer war beim letzten Abendessen überhaupt dabei? Equa bringt die einzelnen Ausgaben zusammen und zeigt, welche Zahlungen noch offen sind.',
                  'One friend covered the hotel, someone else booked train tickets. Who was at the last dinner? Equa brings each expense together and shows which payments remain.',
                )}
              </p>
              <h2>{t('Wie es weitergeht', 'What’s next')}</h2>
              <p>
                {t(
                  'In München arbeiten wir an der iPhone-App. Die Rechner auf useequa.com kannst du schon jetzt kostenlos ohne Konto nutzen. Welche Abrechnung hat euch zuletzt Kopfzerbrechen gemacht?',
                  'We’re building the iPhone app in Munich. You can already use the calculators on useequa.com for free without an account. Which bill did your group find hardest to split?',
                )}
              </p>
              <p><a href={root + 'presse/'}>{t('Presse, Logo und Grafiken', 'Press, logo and graphics')}</a></p>
              <a href="mailto:info@useequa.com">info@useequa.com ↗</a>
            </article>
          )}
          {pro && (
            <article className="reading">
              <h2>{t('Wie soll der Belegscanner funktionieren?', 'How will receipt scanning work?')}</h2>
              <p>
                {t(
                  'Geplant ist, dass du den Bon fotografierst und die erkannten Posten prüfst. Dann ordnest du zum Beispiel die Vorspeise dem ganzen Tisch und ein Getränk nur einer Person zu. Im Webrechner gibst du die Posten selbst ein.',
                  'The plan is to let you take a photo and check the items the scanner finds. You could then split a starter across the table and assign one drink to a single guest. In the web calculator you enter items by hand.',
                )}
              </p>
              <h2>{t('Brauche ich Pro für den Rechner?', 'Do I need Pro to split a bill online?')}</h2>
              <p>
                {t(
                  'Nein. Alle Webrechner sind kostenlos und ohne Abo nutzbar. Equa Pro ist noch nicht erhältlich. Einen festen Starttermin gibt es noch nicht.',
                  'No. All web calculators are free to use without a subscription. Equa Pro is still in development and has no confirmed release date.',
                )}
              </p>
              <a href={root + '#download'}>{t('Equa für iPhone', 'Equa for iPhone')} ↗</a>
            </article>
          )}
          {!hub && (
            <section className="related">
              <h2>{film ? t('Passend dazu', 'Related') : entry || furtherReading[id] || id === 'presse' ? t('Passend dazu', 'Related tools and guides') : t('Mehr Rechner', 'More calculators')}</h2>
              {related.map((k) => (
                <a key={k} href={root + k + '/'}>
                  {pages[k][0][l]}
                  <ArrowUpRight />
                </a>
              ))}
            </section>
          )}
        </>
      )}
    </main>
  )
}
