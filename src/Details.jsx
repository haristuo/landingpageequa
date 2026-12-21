import { ArrowUpRight } from 'lucide-react'
import { useLang } from './LanguageContext'
import { guides } from './guides'
import { pages, sections, topics } from './pages'
import { Calculator } from './Calculator'

const faq = [
  [
    'Brauche ich die App?',
    'Do I need the app?',
    'Alle Rechner laufen kostenlos und ohne Konto im Browser. Die iOS-App ist in Entwicklung. Einen Starttermin für Android gibt es noch nicht.',
    'All calculators work for free in your browser without an account. The iOS app is in development. There is no Android release date yet.',
  ],
  [
    'Wie starte ich meine eigene Gruppe?',
    'How do I start a group?',
    'Wähle „Leer starten“, gib die Namen ein und erfasse je Ausgabe den Betrag und die Person, die vorgestreckt hat. Tippe auf einen Namen unter „Für“, um ihn auszuschließen.',
    'Choose “Start blank”, enter names, then enter an amount and payer for each item. Tap a name under “For” to exclude them.',
  ],
  [
    'Warum zahle ich an jemand anderen?',
    'Why am I paying someone else?',
    'Equa verrechnet alle Ausgaben zuerst. Wer insgesamt 10 € zu wenig gezahlt hat, überweist die 10 € an eine Person mit Guthaben. Die Überweisung erledigt ihr selbst.',
    'Equa offsets expenses first. If you paid €10 less than your share, you pay €10 to someone who advanced money. You make the actual transfers yourselves.',
  ],
  [
    'Wo bleibt der letzte Cent?',
    'Where does the extra cent go?',
    'Bei 10 € für drei Personen sind es 3,34 €, 3,33 € und 3,33 €. Bei gleichem Rest erhält die erste Person in der Liste den zusätzlichen Cent auf ihren Anteil.',
    'Splitting €10 three ways gives €3.34, €3.33 and €3.33. Ties are settled in list order.',
  ],
  [
    'Kann meine Gruppe mitbearbeiten?',
    'Can others edit the split?',
    'Nur du bearbeitest die Rechnung in diesem Tab. Kopiere oder teile das Ergebnis vor dem Schließen. Die Empfänger sehen eine Textnachricht.',
    'Only you edit the split in this tab. Copy or share before closing. Recipients receive a text summary.',
  ],
  [
    'Wie melde ich mich ab?',
    'How do I unsubscribe?',
    'Schreib von deiner eingetragenen Adresse an info@useequa.com und sag uns, ob du die Startinfo, die Produktupdates oder beides abbestellen möchtest.',
    'Email info@useequa.com from your registered address and tell us whether you want to stop the launch email, product updates or both.',
  ],
]
const tools = ['rechner', 'reisen', 'paare', 'wg', 'restaurant', 'miete']
export function Directory() {
  const l = Number(useLang().lang === 'en')
  return (
    <nav className="directory" aria-label={l ? 'All pages' : 'Alle Seiten'}>
      {sections.map(([name, links]) => (
        <div key={name[0]}>
          <h3>{name[l]}</h3>
          {links.map((k) => (
            <a key={k} href={'/' + k + '/'}>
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
                .filter((id) => guides[id])
                .map((id) => (
                  <a key={id} href={'/' + id + '/'}>
                    {pages[id][0][l]}
                  </a>
                ))}
            </div>
          ))}
        </div>
      </details>
    </nav>
  )
}
function Legal({ privacy, de }) {
  const t = (a, b) => (de ? a : b)
  return (
    <article className="reading">
      <h2>{privacy ? t('Verantwortlicher', 'Controller') : t('Anbieter', 'Provider')}</h2>
      <address>
        Haris Turko
        <br />
        Eschenbachstraße 7<br />
        81549 München · {t('Deutschland', 'Germany')}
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
          <h2>{t('Rechner und lokaler Speicher', 'Calculators and local storage')}</h2>
          <p>
            {t(
              'Die Berechnung läuft in deinem Browser. Namen und Beträge werden nicht an Equa übermittelt. Beim Kopieren landet das Ergebnis in deiner Zwischenablage. Beim Klick auf WhatsApp wird die Zusammenfassung mit Namen und Beträgen an WhatsApp übergeben. Im Teilen-Menü entscheidest du, welche App die Daten erhält.',
              'Calculations stay in your browser. Equa does not receive names or amounts. Copy puts results on your clipboard. Clicking WhatsApp passes names and amounts to WhatsApp. In the share menu you choose the receiving app.',
            )}
          </p>
          <p>
            {t(
              'Dein Browser merkt sich nach einer Auswahl die Sprache und nach erfolgreicher Anmeldung den Anmeldestatus mit Zeitpunkt. Das verhindert erneute Eingaben. Diese Einträge bleiben bis zum Löschen der Websitedaten auf deinem Gerät.',
              'Your browser remembers the language you choose and the status and time of a successful signup until you clear site data. This prevents repeat entry.',
            )}
          </p>
          <h2>{t('Warteliste und Produktupdates', 'Waitlist and updates')}</h2>
          <p>
            {t(
              'Mit der Anmeldung willigst du in eine E-Mail zum iOS-Start ein. Regelmäßige Equa-Produktupdates erhältst du nur bei gesonderter Einwilligung. Wir speichern bei Supabase deine E-Mail-Adresse, den Anmeldezeitpunkt und die gewählte Anmeldung. Grundlage ist Art. 6 Abs. 1 lit. a DSGVO. Die Angabe ist freiwillig und zum Erhalt der jeweiligen E-Mails erforderlich. Die Rechner funktionieren auch ohne Anmeldung.',
              'Signing up gives consent to an iOS launch email. Regular Equa product updates require separate consent. Supabase stores your email address, signup time and selection under GDPR Art. 6(1)(a). Providing an email is optional and necessary only to receive the requested messages.',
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
export function Details({ id }) {
  const de = useLang().lang === 'de',
    l = Number(!de),
    t = (a, b) => (de ? a : b)
  const [name, title, copy] = pages[id],
    [lead, end] = title[l].split('|')
  const guide = guides[id]
  const hub = id === 'equa-split'
  const food = ['restaurant', 'brunch', 'grillabend', 'lieferdienst', 'geburtstag'].includes(id)
  const calculator = tools.includes(id) || !!guide,
    legal = ['datenschutz', 'impressum'].includes(id),
    compare = id.endsWith('-alternative'),
    split = id.startsWith('splitwise'),
    pro = id === 'pro'
  const related =
    guide?.related ??
    (calculator ? ['equa-split', ...tools.filter((x) => x !== id)] : ['equa-split', 'paare', 'wg'])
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
            <a href="/">Equa</a> / {name[l]}
          </p>
          <h1>
            {lead}
            {end && <em>{end}</em>}
          </h1>
          <p className="body">{copy[l]}</p>
          {!legal && id !== 'hilfe' && (
            <a
              className="pill dark"
              href={
                hub
                  ? '#topics'
                  : calculator || compare
                    ? '#tool'
                    : pro
                      ? '/restaurant/'
                      : '/rechner/'
              }
            >
              {hub
                ? t('Alle Rechner', 'All calculators')
                : calculator || compare
                  ? t('Jetzt rechnen', 'Calculate now')
                  : pro
                    ? t('Rechnung aufteilen', 'Split a bill')
                    : t('Rechner öffnen', 'Try a calculator')}
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </section>
      {legal ? (
        <Legal de={de} privacy={id === 'datenschutz'} />
      ) : (
        <>
          {compare && (
            <article className="reading">
              <h2>{t('Was passt zu euch?', 'Which fits your group?')}</h2>
              <p>
                {split ? (
                  <>
                    <a href="https://www.splitwise.com/calculators">Splitwise</a>
                    {t(
                      ' bietet spezialisierte Rechner zum Beispiel für Reisen und Miete. In der App könnt ihr laufende Ausgaben in Gruppen verwalten.',
                      ' offers dedicated travel and rent calculators. Its app lets groups manage ongoing shared expenses.',
                    )}
                  </>
                ) : (
                  <>
                    <a href="https://tricount.com/">Tricount</a>
                    {t(
                      ' eignet sich für gemeinsame Listen. Ihr könnt eure Gruppe einladen und unterwegs Ausgaben hinzufügen.',
                      ' supports shared lists. Invite your group and add expenses as you go.',
                    )}
                  </>
                )}
              </p>
              <p>
                {t(
                  'Bei Equa trägt eine Person alle Beträge ohne Konto ein und teilt das Ergebnis als Text. Wer gemeinsam an einer dauerhaft gespeicherten Liste arbeiten möchte, braucht dafür ein anderes Werkzeug.',
                  'In Equa one person enters all amounts without signing up and shares a text result. For ongoing collaborative editing you’ll need a different tool.',
                )}
              </p>
              <details>
                <summary>
                  {t('Weitere Rechner ohne Anmeldung', 'Other tools without signup')}
                </summary>
                <p>
                  <a href="https://www.kittysplit.com/en">Kittysplit</a>
                  {t(
                    ' zeigt eine Beispielreise, die ihr ohne Konto ausprobieren könnt. Bei ',
                    ' offers a sample trip you can try without an account. With ',
                  )}
                  <a href="https://billzer.com/en/">Billzer</a>
                  {t(
                    ' könnt ihr Ausgaben im Browser erfassen und einzelne Personen aus einer Ausgabe herausnehmen.',
                    ' you can enter expenses in the browser and exclude people from individual items.',
                  )}
                </p>
              </details>
            </article>
          )}
          {hub && (
            <>
              <section className="related topics" id="topics">
                {topics.map(([heading, ids]) => (
                  <div key={heading[0]}>
                    <h2>{heading[l]}</h2>
                    {ids.map((k) => (
                      <a key={k} href={'/' + k + '/'}>
                        {pages[k][0][l]}
                        <ArrowUpRight size={18} />
                      </a>
                    ))}
                  </div>
                ))}
              </section>
              <article className="reading">
                <h2>{t('Welcher Rechner passt zu euch?', 'Which calculator should you use?')}</h2>
                <p>
                  {t(
                    'Ihr habt einen Bon mit mehreren Gerichten? Im Restaurantrechner wählt ihr pro Gericht die Gäste aus und gebt das Trinkgeld einmal ein. Haben mehrere Freunde etwas vorgestreckt, nutzt den Gruppenrechner und wählt für jeden Beleg aus, wer bezahlt hat.',
                    'Splitting a receipt? Select the guests for each dish in the restaurant calculator and add the tip once. If several friends paid, choose the group calculator and enter the payer for each receipt.',
                  )}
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
                  <a href="https://www.instagram.com/use.equa/">@use.equa</a>
                  {t(
                    '. Für den App-Start gibt es die ',
                    ' on Instagram. For launch updates join the ',
                  )}
                  <a href="/#waitlist">{t('Warteliste', 'waitlist')}</a>.
                </p>
              </article>
            </>
          )}
          {guide && (
            <article className="reading">
              <h2>{guide.question[l]}</h2>
              <p>{guide.answer[l]}</p>
            </article>
          )}
          {(calculator || compare) && <Calculator kind={id} />}
          {id === 'hilfe' && (
            <article className="reading questions">
              {faq.map(([q, en, a, answer]) => (
                <details key={q}>
                  <summary>{t(q, en)}</summary>
                  <p>{t(a, answer)}</p>
                </details>
              ))}
              <a href="mailto:info@useequa.com">info@useequa.com ↗</a>
            </article>
          )}
          {id === 'ueber-uns' && (
            <article className="reading">
              <h2>{t('Warum Equa?', 'Why Equa?')}</h2>
              <p>
                {t(
                  'Am Ende einer Reise hat eine Person das Hotel bezahlt, jemand anderes die Zugtickets. Und wer war beim letzten Abendessen überhaupt dabei? Equa bringt die einzelnen Ausgaben zusammen und zeigt, welche Zahlungen noch offen sind.',
                  'One friend covered the hotel, someone else booked train tickets. Who was at the last dinner? Equa brings each expense together and shows which payments remain.',
                )}
              </p>
              <h2>{t('Wer dahintersteht', 'Who’s behind it')}</h2>
              <p>
                {t(
                  'Haris Turko entwickelt Equa in München. Die Rechner kannst du heute schon nutzen. Für die iOS-App arbeiten wir an Gruppen, Belegen und einer Übersicht nach Personen. Welche Situation fehlt dir noch?',
                  'Haris Turko is building Equa in Munich. The calculators are available today. The iOS app is being developed with groups, receipts and per-person balances. What would help your group?',
                )}
              </p>
              <a href="mailto:info@useequa.com">info@useequa.com ↗</a>
            </article>
          )}
          {pro && (
            <article className="reading">
              <h2>{t('Was wir planen', 'What we’re planning')}</h2>
              <p>
                {t(
                  'Fotografiere die Rechnung, prüfe die erkannten Posten und ordne sie deinen Freunden zu. Eine Vorspeise könnt ihr teilen, ein Getränk einer Person zuweisen. Auch Währungsumrechnung und mehr Platz für Gruppen und Freunde sind geplant.',
                  'Take a photo, check the items and assign them to friends. Share a starter or assign a drink to one person. Currency conversion and more room for groups and friends are also planned.',
                )}
              </p>
              <h2>{t('Wann geht’s los?', 'When can I join?')}</h2>
              <p>
                {t(
                  'Preise und Starttermin stehen noch nicht fest. Für unsere Web-Rechner brauchst du kein Abo. Die Warteliste ist kostenlos.',
                  'Pricing and launch date are still open. Web calculators require no subscription. The waitlist is free.',
                )}
              </p>
              <a href="/#waitlist">{t('Zur iOS-Warteliste', 'Join the iOS waitlist')} ↗</a>
            </article>
          )}
          {!hub && (
            <section className="related">
              <h2>{t('Mehr Rechner', 'More calculators')}</h2>
              {related.map((k) => (
                <a key={k} href={'/' + k + '/'}>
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
