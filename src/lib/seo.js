import { appStoreUrl } from './iphone.js'
import { pages, topics } from '../pages.js'

export const origin = 'https://useequa.com'
export const languageRoot = lang => lang === 'en' ? '/en/' : '/'
export const pagePath = (lang, id) => languageRoot(lang) + (id ? id + '/' : '')

export function route(path) {
  const parts = path.split('/').filter(Boolean)
  const lang = parts[0] === 'en' ? 'en' : 'de'
  const id = parts[lang === 'en' ? 1 : 0]
  return { lang, id: id && id !== 'index.html' ? id : '' }
}

const home = [
  ['Equa – Ausgaben teilen und mit Freunden abrechnen',
   'Wer schuldet wem wie viel? Mit Equa teilst du Ausgaben im Urlaub, in der WG und im Restaurant. Kostenlos im Browser rechnen und das Ergebnis teilen.'],
  ['Equa – Split bills and shared expenses with friends',
   'Split bills for trips, groceries and meals with friends. See who owes whom and share the result for free in your browser, without an account.'],
]
const titles = {
  'spritkosten-teilen': ['Spritkosten für Teilstrecken berechnen – Equa', 'Split fuel costs when passengers join along the way – Equa'],
  'ferienhaus-kosten': ['Ferienhauskosten nach Übernachtungen aufteilen – Equa', 'Split holiday rental costs by night and guest – Equa'],
  'festival-kosten': ['Festivalkosten teilen mit Camping, Pfand und Shuttle – Equa', 'Festival expense calculator for camping and transport – Equa'],
  'skiurlaub-kosten': ['Skiurlaub abrechnen mit Hütte, Skipass und Leihski – Equa', 'Split ski trip costs for lodging, passes and rentals – Equa'],
  'camping-kosten': ['Campingkosten pro Zelt und Person berechnen – Equa', 'Split camping costs by tent, guest and electricity use – Equa'],
  'taxi-teilen': ['Taxikosten bei mehreren Stopps aufteilen – Equa', 'Split a taxi fare with multiple drop-offs – Equa'],
  'geschenk-aufteilen': ['Gruppengeschenk aufteilen und Beiträge berechnen – Equa', 'Group gift calculator for contributions and repayments – Equa'],
  'geburtstag': ['Geburtstagsessen aufteilen und jemanden einladen – Equa', 'Split a birthday dinner and treat the guest of honour – Equa'],
  'grillabend': ['Grillkosten für verschiedene Menüs aufteilen – Equa', 'Split barbecue costs for different diets – Equa'],
  'einkauf-teilen': ['WG-Einkauf aufteilen mit privaten Artikeln – Equa', 'Split a grocery receipt with personal items – Equa'],
  'umzugskosten': ['Umzugskosten teilen für Transporter, Sprit und Kartons – Equa', 'Split moving costs for van hire, fuel and boxes – Equa'],
  'sportplatz-kosten': ['Tennis und Padel – Platzmiete nach Spielzeit teilen – Equa', 'Split tennis and padel court fees by playing time – Equa'],
  'brunch': ['Brunch aufteilen mit Kinderpreisen und Getränken – Equa', 'Split a brunch bill with kids’ prices and drinks – Equa'],
  'lieferdienst': ['Essensbestellung mit Liefergebühr und Rabatt teilen – Equa', 'Split a takeaway order with delivery fees and discounts – Equa'],
  'nebenkosten-wg': ['WG-Nebenkosten beim Auszug anteilig berechnen – Equa', 'Split a utility bill when a flatmate moves out – Equa'],
  'equa-split': ['Equa Split – Kostenlose Rechner für gemeinsame Ausgaben', 'Equa Split – Free bill splitters for every occasion'],
  'rechner': ['Wer schuldet wem wie viel? Gruppenrechner – Equa', 'Who owes whom? Free group expense calculator – Equa'],
  'reisen': ['Reisekosten mit Freunden teilen – Urlaubsrechner | Equa', 'Split travel expenses with friends – Trip calculator | Equa'],
  'paare': ['Ausgaben als Paar teilen und verrechnen – Equa', 'Split expenses as a couple – 50/50 calculator | Equa'],
  'wg': ['WG-Kosten teilen – Strom und Einkäufe abrechnen | Equa', 'Split household bills and groceries with flatmates – Equa'],
  'restaurant': ['Restaurantrechnung mit Trinkgeld pro Person teilen – Equa', 'Split a restaurant bill by item with tip – Equa'],
  'miete': ['WG-Miete nach Zimmergröße berechnen – Mietrechner | Equa', 'Split rent by room size – Rent and utilities calculator | Equa'],
  'ueber-uns': ['Über Equa – Gemeinsame Ausgaben teilen | München', 'About Equa – A bill splitter built in Munich'],
  'hilfe': ['Equa Hilfe – Rechnungen aufteilen und Ergebnisse teilen', 'Equa help – Split bills, settle balances and share results'],
  'pro': ['Equa Pro – Geplante Funktionen für die iPhone-App', 'Equa Pro – Planned features for the iPhone app'],
  'splitwise-alternative': ['Splitwise-Alternative ohne Anmeldung im Browser – Equa', 'Splitwise alternative without sign-up – Equa'],
  'tricount-alternative': ['Tricount-Alternative für die Reiseabrechnung – Equa', 'Tricount alternative for settling trip expenses – Equa'],
  'datenschutz': ['Datenschutz bei Equa – Rechner, Website und E-Mails', 'Equa privacy notice – Calculators, website and email'],
  'impressum': ['Impressum und Kontakt – Equa | useequa.com', 'Legal notice and contact details – Equa | useequa.com'],
}

export function metadata(lang, id) {
  const l = Number(lang === 'en')
  const url = origin + pagePath(lang, id)
  if (!id) return { url, title: home[l][0], description: home[l][1] }
  return { title: titles[id][l], description: pages[id][2][l], url }
}

// Use the same public facts for prerendered HTML and in-place language changes.
// Never serialize the state of a calculator or the URL of a private invitation.
export function structuredData(lang, id) {
  const { url, title, description } = metadata(lang, id)
  const l = Number(lang === 'en')
  const site = origin + '/#website'
  const publisher = origin + '/#organization'
  const type = { 'ueber-uns': 'AboutPage', 'equa-split': 'CollectionPage' }[id] || 'WebPage'
  const page = {
    '@type': type, '@id': url + '#page', url, name: title, description, inLanguage: lang,
    isPartOf: { '@id': site }, publisher: { '@id': publisher },
  }
  const graph = [page]
  if (!id) {
    graph.push({
      '@type': 'WebSite', '@id': site, name: 'Equa', url: origin + '/',
      alternateName: ['UseEqua', 'useequa.com', 'use.equa', 'Equa Split', 'UseEqua Split'],
      inLanguage: ['de', 'en'], publisher: { '@id': publisher },
    })
    page.about = {
      '@type': 'MobileApplication', '@id': origin + '/#ios', name: 'Equa',
      operatingSystem: 'iOS', applicationCategory: 'FinanceApplication',
      description: appStoreUrl
        ? (lang === 'de' ? 'Equa für iPhone ist im App Store erhältlich.' : 'Equa for iPhone is available on the App Store.')
        : (lang === 'de' ? 'Equa für iPhone ist in Entwicklung.' : 'Equa for iPhone is in development.'),
      image: origin + '/equa-favicon.png',
    }
  } else {
    page.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Equa', item: origin + languageRoot(lang) },
        { '@type': 'ListItem', position: 2, name: pages[id][0][l], item: url },
      ],
    }
  }
  if (id === 'equa-split') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: topics.flatMap(([, ids]) => ids).map((key, index) => ({
        '@type': 'ListItem', position: index + 1, name: pages[key][0][l], url: origin + pagePath(lang, key),
      })),
    }
  }
  if (!id || id === 'ueber-uns' || id === 'impressum') {
    graph.push({
      '@type': 'Organization', '@id': publisher, name: 'Equa', url: origin + '/',
      logo: origin + '/equa-favicon.png', email: 'info@useequa.com',
      sameAs: ['https://www.instagram.com/use.equa/', 'https://www.linkedin.com/company/equaappsplitpaydone/'],
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}
