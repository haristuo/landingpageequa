import { webPrivacy } from '../src/webPrivacy.js'
import { appTerms } from '../src/appTerms.js'
import { appPrivacy } from '../src/appPrivacy.js'
import { postBodies } from '../src/postBodies.js'
import { legalContacts } from '../src/legalContacts.js'
import { fileURLToPath } from 'node:url'
import { articles } from '../src/articles.js'
import { calculatorAnswers } from '../src/calculatorAnswers.js'
import { comparisons } from '../src/comparisons.js'
import { guides } from '../src/guides.js'
import { newCalculators } from '../src/newCalculators.js'
import { films } from '../src/films.js'
import { readCaptions } from './film-cues.mjs'

const collections = { webPrivacy, appPrivacy, appTerms, postBodies, legalContacts, articles, calculatorAnswers, comparisons, guides, newCalculators }
const captions = readCaptions()

// Keep both translations for in-place language changes. The other routes
// only need a label and the type used by the navigation and analytics.
export function routeData(id) {
  const data = {}
  for (const [key, entries] of Object.entries(collections)) {
    if (Object.hasOwn(entries, id)) data[key] = { [id]: entries[id] }
  }
  if (Object.hasOwn(films, id)) {
    const prefix = films[id].base + '.'
    data.captions = Object.fromEntries(Object.entries(captions).filter(([file]) => file.startsWith(prefix)))
  }
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

export function navigationIndex(entries) {
  return Object.fromEntries(Object.entries(entries).map(([id, entry]) =>
    [id, entry.page ? { page: [entry.page[0]], kind: entry.kind } : {}]))
}

// Only change the production browser build. Node tests, the dev server and
// the HTML renderer continue to read the complete source collections.
export function pageContentPlugin() {
  const files = new Map(Object.keys(collections).map(key =>
    [fileURLToPath(new URL('../src/' + key + '.js', import.meta.url)).replaceAll('\\', '/'), key]))
  const loadData = "JSON.parse(document.getElementById('equa-content')?.textContent || '{}')"
  return {
    name: 'equa-page-content',
    apply: 'build',
    load(id, options) {
      if (options?.ssr) return
      if (id === '\0equa-content') return 'export default ' + loadData
      const key = files.get(id)
      if (!key) return
      const index = JSON.stringify(navigationIndex(collections[key]))
      return "import data from 'virtual:equa-content';export const " + key +
        ' = Object.assign(' + index + ', data.' + key + ')'
    },
    resolveId(id) {
      if (id === 'virtual:equa-content') return '\0equa-content'
    },
  }
}
