import { pages } from '../pages.js'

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
  ['Equa – Ausgaben mit Freunden teilen und abrechnen',
    'Teile mit Equa die Kosten für den Urlaub, den WG-Einkauf oder das Abendessen. Der kostenlose Rechner zeigt dir ohne Anmeldung, wer wem wie viel schuldet.'],
  ['Equa – Split expenses with friends and settle up',
    'Split trip costs, groceries or a restaurant bill with Equa. Use the free calculator to see who owes whom, without creating an account.'],
]
const titles = {
  'equa-split': ['Equa Split – Kostenlose Rechner für Gruppen | UseEqua', 'Equa Split – Free bill splitters for groups'],
  restaurant: ['Restaurantrechnung teilen mit Trinkgeld – Equa', 'Split a restaurant bill by item with tip – Equa'],
  reisen: ['Reisekosten mit Freunden teilen – Equa', 'Split travel expenses with friends – Equa'],
  rechner: ['Wer zahlt wem? Kostenloser Gruppenrechner – Equa', 'Who owes whom? Free group expense calculator – Equa'],
  wg: ['WG-Kosten und Einkäufe aufteilen – Equa', 'Split shared bills and groceries with flatmates – Equa'],
  paare: ['Gemeinsame Ausgaben als Paar aufteilen – Equa', 'Split expenses as a couple – Equa'],
}

export function metadata(lang, id) {
  const l = Number(lang === 'en')
  const url = origin + pagePath(lang, id)
  if (!id) return { url, title: home[l][0], description: home[l][1] }
  const [labels, , descriptions] = pages[id]
  const label = labels[l]
  const title = titles[id]?.[l] ?? (label.includes('Equa') ? label : label + ' – Equa')
  return { title, description: descriptions[l], url }
}
