import { blogPages, categories, posts } from '../blog.js'
import { films } from '../films.js'
import { library, publicationDate, sources } from '../library.js'
import { storeLinks, releaseText } from './stores.js'
import { pages, topics } from '../pages.js'

export const origin = 'https://useequa.com'
export const languageRoot = lang => lang === 'en' ? '/en/' : '/'
export const pagePath = (lang, id) => languageRoot(lang) + (id ? id + '/' : '')

export function route(path) {
  const parts = path.split('/').filter(Boolean)
  const lang = parts[0] === 'en' ? 'en' : 'de'
  const local = parts.slice(lang === 'en' ? 1 : 0)
  const id = local[0] === 'blog' ? local.filter(p => p !== 'index.html').join('/') : local[0]
  return { lang, id: id && id !== 'index.html' ? id : '' }
}

const home = [
  ['Equa – Ausgaben mit Freunden teilen und abrechnen',
   'Wer schuldet wem wie viel? Mit Equa teilst du Ausgaben im Urlaub, in der WG und im Restaurant. Kostenlos im Browser rechnen und das Ergebnis teilen.'],
  ['Equa – Split expenses with friends',
   'Split bills for trips, groceries and meals with friends. See who owes whom and share the result for free in your browser, without an account.'],
]
const titles = {
  ...Object.fromEntries(Object.entries(blogPages).map(([id, [, label]]) => [
    id, label.map(title => Object.hasOwn(categories, id) ? title : title + ' – Equa Blog'),
  ])),
  ...Object.fromEntries(Object.values(films).map(f => [f.slug, f.title])),
  presse: ['Equa Presse – Kontakt, Logo und Rechenbeispiele', 'Equa press kit – Contact, logo and worked examples'],
  ...Object.fromEntries(Object.entries(library).map(([id, entry]) => [id, entry.title])),
  'spritkosten-teilen': ['Spritkosten teilen – Mitfahrer pro Etappe auswählen | Equa', 'Split fuel costs by passenger and trip segment | Equa'],
  'ferienhaus-kosten': ['Ferienhauskosten teilen – Rechner für jede Nacht | Equa', 'Vacation rental calculator – Split costs by night | Equa'],
  'festival-kosten': ['Festivalkosten teilen mit Camping, Pfand und Shuttle – Equa', 'Festival expense calculator for camping and transport – Equa'],
  'skiurlaub-kosten': ['Skiurlaub abrechnen – Hütte, Skipass und Skiverleih | Equa', 'Ski trip cost calculator – Chalet, passes and hire | Equa'],
  'camping-kosten': ['Campingkosten pro Zelt und Person berechnen – Equa', 'Split camping costs by tent, guest and electricity use – Equa'],
  'taxi-teilen': ['Taxikosten teilen – Rechner für mehrere Stopps | Equa', 'Taxi fare splitter for multiple stops | Equa'],
  'geschenk-aufteilen': ['Gruppengeschenk aufteilen – Wie viel zahlt jeder? | Equa', 'Group gift calculator – How much does everyone pay? | Equa'],
  'geburtstag': ['Geburtstagsessen aufteilen und jemanden einladen – Equa', 'Split a birthday dinner and treat the guest of honour – Equa'],
  'grillabend': ['Grillkosten für verschiedene Menüs aufteilen – Equa', 'Split barbecue costs for different diets – Equa'],
  'einkauf-teilen': ['WG-Einkauf aufteilen mit privaten Artikeln – Equa', 'Split a grocery receipt with personal items – Equa'],
  'umzugskosten': ['Umzugskosten teilen für Transporter, Sprit und Kartons – Equa', 'Split moving costs for van hire, fuel and boxes – Equa'],
  'sportplatz-kosten': ['Tennis und Padel – Platzmiete nach Spielzeit teilen – Equa', 'Split tennis and padel court fees by playing time – Equa'],
  'brunch': ['Brunch-Rechnung teilen – Kinderpreise und Getränke | Equa', 'Brunch bill splitter – Kids’ prices and drinks | Equa'],
  'lieferdienst': ['Essensbestellung mit Liefergebühr und Rabatt teilen – Equa', 'Split a takeaway order with delivery fees and discounts – Equa'],
  'nebenkosten-wg': ['WG-Nebenkosten beim Auszug anteilig berechnen – Equa', 'Split a utility bill when a flatmate moves out – Equa'],
  'equa-split': ['Equa Split – 29 kostenlose Rechner für gemeinsame Ausgaben', 'Equa Split – 29 free online bill splitters'],
  'rechner': ['Gruppenrechner – Wer schuldet wem wie viel? | Equa', 'Group expense calculator – Who owes whom? | Equa'],
  'reisen': ['Reisekosten aufteilen ohne Anmeldung – Urlaubsrechner | Equa', 'Trip expense calculator – Split costs with friends | Equa'],
  'paare': ['50/50-Rechner für Paare – Wer zahlt wem wie viel? | Equa', '50/50 bill split calculator for couples | Equa'],
  'wg': ['WG-Kosten teilen – Strom und Einkäufe abrechnen | Equa', 'Split household bills and groceries with flatmates – Equa'],
  'restaurant': ['Restaurantrechnung aufteilen mit Trinkgeld – Equa', 'Split a restaurant bill by item with tip – Equa'],
  'miete': ['WG-Mietrechner – Miete nach Zimmergröße aufteilen | Equa', 'Rent split calculator by room size | Equa'],
  'ueber-uns': ['Über Equa – Gemeinsame Ausgaben teilen | München', 'About Equa – A bill splitter built in Munich'],
  'hilfe': ['Equa Hilfe – Rechnungen aufteilen und Ergebnisse teilen', 'Equa help – Split bills, settle balances and share results'],
  'pro': ['Equa Pro – Geplante Funktionen für iPhone und Android', 'Equa Pro – Planned features for iPhone and Android'],
  'splitwise-alternative': ['Kostenlose Splitwise-Alternative ohne Anmeldung – Equa', 'Free Splitwise alternative without sign-up – Equa'],
  'tricount-alternative': ['Tricount-Alternative für Reisen ohne Anmeldung – Equa', 'Tricount alternative for trips without sign-up – Equa'],
  nutzungsbedingungen: ['Nutzungsbedingungen der Equa App | Version 1', 'Equa app terms of use | Version 1'],
  'app-datenschutz': ['Datenschutzerklärung der Equa App – iOS und Android', 'Equa app privacy policy – iOS and Android'],
  'datenschutz': ['Datenschutz bei Equa – Rechner, Website und E-Mails', 'Equa privacy notice – Calculators, website and email'],
  'impressum': ['Impressum und Kontakt – Equa | useequa.com', 'Legal notice and contact details – Equa | useequa.com'],
}

export function preview(lang, id) {
  const english = lang === 'en'
  if (Object.hasOwn(films, id)) {
    const f = films[id]
    return { image: origin + f.base + '.webp', alt: f.label[Number(english)] }
  }
  if (id === 'pro' || Object.hasOwn(blogPages, id)) {
    const post = posts.find(p => p.id === id || p.category === id) || posts[0]
    const slug = id === 'pro' ? 'pro' : post.slug
    const alt = id === 'pro' ? ['Equa Pro auf Reisen', 'Equa Pro on the road'] : post.alt || post.title
    return { image: origin + '/media/journal/' + slug + '.png', alt: alt[Number(english)] }
  }
  const rental = ['ferienhaus-aufteilen', 'ferienhaus-kosten', 'personennaechte', 'presse'].includes(id)
  const income = ['gemeinsame-kosten-paare', 'kosten-nach-einkommen'].includes(id)
  const kind = income ? 'einkommen' : rental ? 'ferienhaus' : id === 'miete' ? 'miete' : 'equa'
  const alts = {
    einkommen: ['1.500 € Miete bei 2.400 € und 1.600 € netto. Je 750 € oder 900 € und 600 € nach Einkommen.', '€1,500 rent on net incomes of €2,400 and €1,600. Pay €750 each or €900 and €600 by income.'],
    ferienhaus: ['Der später anreisende Gast zahlt 60 € nach Belegung oder 72 € nach Personennächten.', 'The late guest pays €60 by nightly occupancy or €72 by guest nights.'],
    miete: ['WG-Miete mit Nebenkosten für drei Zimmer mit 14, 18 und 22 Quadratmetern.', 'Rent and bills for three bedrooms measuring 14, 18 and 22 square metres.'],
    equa: ['Equa – 29 kostenlose Rechner für gemeinsame Ausgaben.', 'Equa – 29 free calculators for splitting expenses.'],
  }
  return { image: origin + '/media/' + kind + '-' + lang + '.png', alt: alts[kind][Number(english)] }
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
      '@type': 'MobileApplication', '@id': origin + '/#app', name: 'Equa',
      ...(storeLinks.length > 0 && { downloadUrl: storeLinks }),
      operatingSystem: ['iOS', 'Android'], applicationCategory: 'FinanceApplication',
      description: releaseText(lang),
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
  if (Object.hasOwn(films, id)) {
    const f = films[id]
    page.mainEntity = {
      '@type': 'VideoObject', '@id': url + '#film', mainEntityOfPage: { '@id': page['@id'] },
      name: f.story.film[l], description, uploadDate: '2026-12-22', duration: 'PT28S',
      thumbnailUrl: origin + f.base + '.webp', contentUrl: origin + f.base + '.mp4',
      caption: ['de', 'en'].map(code => ({
        '@type': 'MediaObject', inLanguage: code, encodingFormat: 'text/vtt',
        contentUrl: origin + f.base + '.' + code + '.vtt',
      })),
      publisher: { '@type': 'Organization', '@id': publisher, name: 'Equa', url: origin + '/' },
      isFamilyFriendly: true, isAccessibleForFree: true,
    }
  }
  const post = posts.find(entry => entry.id === id)
  if (Object.hasOwn(blogPages, id)) {
    const sections = [...new Set(['blog', post?.category, id].filter(Boolean))]
    page.breadcrumb.itemListElement = [
      page.breadcrumb.itemListElement[0],
      ...sections.map((key, index) => ({
        '@type': 'ListItem', position: index + 2, name: pages[key][0][l], item: origin + pagePath(lang, key),
      })),
    ]
  }
  if (post) {
    page.mainEntity = {
      '@type': 'BlogPosting', '@id': url + '#article', url, datePublished: post.published,
      publisher: { '@type': 'Organization', '@id': publisher, name: 'Equa', url: origin + '/' },
      isAccessibleForFree: true, ...(post.sources && { citation: post.sources.map(([url]) => url) }),
      headline: post.title[l], description, inLanguage: lang,
      mainEntityOfPage: { '@id': page['@id'] }, image: origin + post.image,
      author: { '@type': 'Organization', name: 'Equa', url: origin + '/' },
      articleSection: categories[post.category][l],
    }
  } else if (Object.hasOwn(categories, id)) {
    page['@type'] = 'CollectionPage'
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: posts.filter(p => id === 'blog' || p.category === id).map((p, index) => ({
        '@type': 'ListItem', name: p.title[l], position: index + 1, url: origin + pagePath(lang, p.id),
      })),
    }
  }
  if (library[id]?.sections) {
    page.mainEntity = {
      '@type': 'Article', '@id': url + '#article', mainEntityOfPage: { '@id': page['@id'] },
      headline: pages[id][1][l].replace('|', ''), description, inLanguage: lang,
      datePublished: publicationDate,
      citation: library[id].sources?.map(key => sources[key][l + 1] || sources[key][1]),
      author: { '@type': 'Organization', '@id': publisher, name: 'Equa', url: origin + '/' },
      image: origin + (id === 'rechnung-im-restaurant' || id === 'klusek-alternative'
        ? '/dinner.webp' : '/riviera.webp'),
    }
  }
  if (id === 'presse') {
    const dataset = (anchor, file, name, summary, datePublished) => ({
      '@type': 'Dataset', '@id': url + '#' + anchor, url: url + '#' + anchor,
      name, description: summary, datePublished, inLanguage: lang,
      creator: { '@id': publisher }, isAccessibleForFree: true,
      image: origin + '/media/' + file + '-' + lang + '.png',
      distribution: {
        '@type': 'DataDownload', encodingFormat: 'text/csv',
        contentUrl: origin + '/media/' + file + '-' + lang + '.csv',
      },
    })
    page.mainEntity = [
      dataset('material', 'ferienhaus',
        l ? 'Holiday rental costs for late arrivals' : 'Ferienhauskosten bei späterer Anreise',
        l ? '126 calculated examples comparing two ways to divide a holiday rental at €180 per night.' : '126 Modellrechnungen zu zwei Aufteilungen eines Ferienhauses für 180 € pro Nacht.',
        '2026-12-22'),
      dataset('einkommen', 'einkommen',
        l ? 'Rent split equally or by income' : 'Miete zu gleichen Teilen oder nach Einkommen',
        l ? '25 model calculations compare equal and income-based rent shares for two people with €4,000 in combined monthly take-home pay.' : '25 Modellrechnungen vergleichen die Miete bei 50/50 und nach Einkommen für zwei Personen mit zusammen 4.000 € netto im Monat.',
        '2027-01-01'),
    ]
  }
  if (topics.some(([, ids]) => ids.includes(id))) {
    page.mainEntity = {
      '@type': 'WebApplication', '@id': url + '#tool', url: url + '#tool',
      name: title, description, inLanguage: lang, operatingSystem: 'Any',
      applicationCategory: 'FinanceApplication', isAccessibleForFree: true,
      publisher: { '@type': 'Organization', '@id': publisher, name: 'Equa', url: origin + '/' },
      image: preview(lang, id).image, mainEntityOfPage: { '@id': page['@id'] },
    }
  }
  if (id === 'ueber-uns') page.mainEntity = { '@id': publisher }
  if (id === 'equa-split') {
    page.mainEntity = {
      '@type': 'ItemList',
      itemListElement: topics.flatMap(([, ids]) => ids).map((key, index) => ({
        '@type': 'ListItem', position: index + 1, name: pages[key][0][l], url: origin + pagePath(lang, key),
      })),
    }
  }
  if (!id || id === 'ueber-uns' || id === 'impressum' || id === 'presse') {
    graph.push({
      '@type': 'Organization', '@id': publisher, name: 'Equa', url: origin + '/',
      logo: origin + '/media/equa.png', email: 'info@useequa.com',
      sameAs: ['https://www.instagram.com/use.equa/', 'https://www.linkedin.com/company/equaappsplitpaydone/'],
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}
