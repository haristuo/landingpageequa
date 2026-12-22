import { articles } from './articles.js'
import { comparisons } from './comparisons.js'
import { newCalculators } from './newCalculators.js'

export const library = { ...newCalculators, ...articles, ...comparisons }
export const readingGroups = [
  [['Ratgeber', 'Guides'], Object.keys(articles)],
  [['Vergleiche', 'Comparisons'], Object.keys(comparisons)],
]
export const publicationDate = '2026-12-22'
export const sources = {
  kitty: ['Kittysplit', 'https://www.kittysplit.com/de', 'https://www.kittysplit.com/en'],
  billzer: ['Billzer', 'https://billzer.com/de', 'https://billzer.com/en'],
  splitwise: ['Splitwise', 'https://www.splitwise.com/'],
  pro: ['Splitwise Pro', 'https://www.splitwise.com/pro'],
  tricount: ['Tricount FAQ', 'https://help.tricount.com/en/articles/tricount-faqs'],
  klusek: ['Klusek', 'https://klusek.app/de/tools/restaurant-bill-splitter'],
  zeit: ['Zeitrip', 'https://zeitrip.com/de/reisekosten-teilen/'],
}
export const furtherReading = {
  paare: ['kosten-nach-einkommen', 'gemeinsame-kosten-paare', 'kosten-prozentual-teilen'],
  wg: ['kosten-nach-anteilen', 'billzer-alternative'],
  miete: ['kosten-nach-einkommen', 'gemeinsame-kosten-paare'],
  reisen: ['reisekasse', 'reisekasse-fuehren', 'reisekosten-waehrungen', 'zeitrip-alternative'],
  rechner: [
    'kosten-nach-anteilen',
    'kosten-prozentual-teilen',
    'kosten-teilen-ohne-anmeldung',
    'rueckerstattung-aufteilen',
  ],
  restaurant: ['trinkgeldrechner', 'rechnung-im-restaurant', 'klusek-alternative'],
  brunch: ['kosten-nach-anteilen', 'trinkgeldrechner'],
  'spritkosten-teilen': ['fahrtkostenrechner'],
  'einkauf-teilen': ['billzer-alternative'],
  'ferienhaus-kosten': ['personennaechte', 'ferienhaus-aufteilen'],
  'festival-kosten': ['pfand-rechner', 'rueckerstattung-aufteilen'],
  'splitwise-alternative': [
    'splitwise-oder-tricount',
    'kosten-prozentual-teilen',
    'kittysplit-alternative',
  ],
  'tricount-alternative': [
    'splitwise-oder-tricount',
    'zeitrip-alternative',
    'kosten-teilen-ohne-anmeldung',
  ],
}
