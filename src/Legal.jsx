import { legalContacts } from './legalContacts'
import { appTerms } from './appTerms'
import { appPrivacy } from './appPrivacy'
import { webPrivacy } from './webPrivacy'
import './legal.css'

const anchors = [
  'app',
  'profil',
  'sichtbarkeit',
  'ausgaben',
  'gruppenverlauf',
  'gaeste',
  'gastlinks',
  'belege',
  'meldungen',
  'quiz',
  'pro',
  'mitteilungen',
  'speicher',
  'fehler',
  'support',
  'konto-loeschen',
  'folgen',
  'transfers',
  'rechte',
  'widerspruch',
]
const providers = {
  Vercel: 'https://vercel.com/legal/dpa',
  Supabase: 'https://supabase.com/legal/customer-resources/data-processing-addendum',
  Brevo: 'https://www.brevo.com/de/legal/privacypolicy/',
  Microsoft:
    'https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/faq?view=doc-intel-4.0.0',
  Expo: 'https://expo.dev/privacy',
  Apple: 'https://www.apple.com/legal/privacy/',
  Google: 'https://policies.google.com/privacy',
  Sentry: 'https://sentry.io/legal/dpa/',
  RevenueCat: 'https://www.revenuecat.com/dpa',
}

export function Legal({ id, de }) {
  const contact = legalContacts[id]
  const t = (a, b) => (de ? a : b)
  const app = id === 'app-datenschutz'
  const terms = id === 'nutzungsbedingungen'
  const privacy = !terms && id !== 'impressum'
  const root = de ? '/' : '/en/'
  const blocks = terms
    ? appTerms[id][t('de', 'en')].map((row, i) => [`terms-${i + 1}`, ...row])
    : app
    ? appPrivacy[id][t('de', 'en')].map((row, i) => [anchors[i], ...row])
    : (webPrivacy[id]?.map((row) => [row[0], ...row[t(1, 2)]]) ?? [])
  const other = root + (app ? 'datenschutz/' : 'app-datenschutz/')
  const vendors = app
    ? ['Supabase', 'Microsoft', 'Brevo', 'Expo', 'Apple', 'Google', 'Sentry', 'RevenueCat']
    : ['Vercel', 'Supabase', 'Brevo', 'Google']
  return (
    <article className="reading legal-copy">
      {privacy && (
        <nav aria-label={t('Schnellzugriff', 'Quick links')}>
          <a href={other}>
            {app
              ? t('Website-Datenschutz', 'Website privacy')
              : t('App-Datenschutz', 'App privacy')}
          </a>
          {app ? (
            <a href="#konto-loeschen">{t('Konto löschen', 'Delete account')}</a>
          ) : (
            <a href="#statistik">{t('Statistik', 'Analytics')}</a>
          )}
          <a href="#gaeste">{t('Für Gäste', 'For guests')}</a>
          <a href="#rechte">{t('Deine Rechte', 'Your rights')}</a>
          <a href="#widerspruch">{t('Widerspruch', 'Object to processing')}</a>
        </nav>
      )}
      <h2>{privacy ? t('Verantwortlicher', 'Controller') : t('Anbieter', 'Provider')}</h2>
      <address>
        <span data-nosnippet="">
          {contact.name}
          <br />
          {contact.street}
          <br />
          {contact.city}{terms ? ', Deutschland' : ' · ' + t('Deutschland', 'Germany')}
        </span>
        <br />
        <a href="mailto:info@useequa.com">info@useequa.com</a>
      </address>
      {blocks.map(([anchor, title, ...text]) => (
        <section key={anchor} className={anchor === 'widerspruch' ? 'right-to-object' : undefined}>
          <h2 id={anchor}>{title}</h2>
          {text.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {anchor === 'statistik' && (
            <a href="#statistics">
              {t('Zu den Datenschutzeinstellungen', 'Go to privacy settings')}
            </a>
          )}
          {anchor === 'gaeste' && !app && (
            <a href={other + '#gaeste'}>
              {t('Datenschutz für Gäste in der App', 'Guest privacy in the app')}
            </a>
          )}
          {anchor === 'konto-loeschen' && (
            <a
              href={
                'mailto:info@useequa.com?subject=' +
                encodeURIComponent(t('Equa-Konto löschen', 'Delete my Equa account'))
              }
            >
              {t('Löschung per E-Mail anfordern', 'Request deletion by email')}
            </a>
          )}
          {anchor === 'transfers' && (
            <nav aria-label={t('Informationen der Anbieter', 'Provider information')}>
              {vendors.map((name) => (
                <a key={name} href={providers[name]} rel="noreferrer">
                  {name}
                </a>
              ))}
            </nav>
          )}
          {anchor === 'widerspruch' && <a href="mailto:info@useequa.com">info@useequa.com</a>}
        </section>
      ))}
      {terms && (
        <aside aria-labelledby="product-info">
          <h2 id="product-info">{t('Hinweise zur App', 'About the app')}</h2>
          <p>
            {t(
              'Im Quizduell spielt ihr um Punkte. Eure offenen Beträge bleiben gleich.',
              'In a quiz duel you play for points. Your outstanding balances stay the same.',
            )}
          </p>
          <p>
            {t(
              'Wenn du Equa Pro über Apple abonnierst, siehst du Preis, Laufzeit und eine mögliche Probezeit vor dem Kauf. Das Abo verlängert sich automatisch, bis du es bei Apple kündigst. Das Löschen deines Equa-Kontos beendet das Abo nicht.',
              'If you subscribe to Equa Pro through Apple, you see the price, duration and any trial before purchase. The subscription renews automatically until you cancel it through Apple. Deleting your Equa account does not cancel your subscription.',
            )}
          </p>
          <nav aria-label={t('Abo und Datenschutz', 'Subscription and privacy')}>
            <a href="https://apps.apple.com/account/subscriptions">
              {t('Apple-Abo verwalten', 'Manage Apple subscription')}
            </a>
            <a href={other + '#pro'}>{t('Datenschutz bei Käufen', 'Purchase privacy')}</a>
          </nav>
        </aside>
      )}
      {privacy && (
        <nav aria-label={t('Rechtsquellen', 'Legal sources')}>
          <a
            href={
              'https://eur-lex.europa.eu/legal-content/' +
              t('DE', 'EN') +
              '/TXT/?uri=CELEX:32016R0679'
            }
          >
            {t('DSGVO', 'GDPR')}
          </a>
          <a href="https://www.gesetze-im-internet.de/ttdsg/__25.html">§ 25 TDDDG</a>
          <a href="#top">{t('Nach oben', 'Back to top')} ↑</a>
        </nav>
      )}
    </article>
  )
}
