import { pages } from '../pages.js'
import { origin, pagePath } from './seo.js'
import { guides } from '../guides.js'
import { library } from '../library.js'
import { calculatorAnswers } from '../calculatorAnswers.js'

export const preferenceKey = 'equa-statistics-v1'
export const tools = new Set(Object.keys(pages).filter(id =>
  guides[id] || calculatorAnswers[id] || library[id]?.kind === 'tool' ||
  (!library[id] && id.endsWith('-alternative'))
))
const paths = new Set(['de', 'en'].flatMap(lang =>
  ['', ...Object.keys(pages)].map(id => pagePath(lang, id))
))

export function preference() {
  try {
    const value = localStorage.getItem(preferenceKey)
    if (value === 'yes' || value === 'no') return value
  } catch { /* No storage means no analytics. */ }
  return ''
}

export function eligible(url, referrer, choice) {
  if (choice !== 'yes') return false
  try {
    const u = new URL(url)
    if (u.origin !== origin || !paths.has(u.pathname) || u.search ||
        (u.hash && !/^#(tool|features|kino|how-it-works|download|testimonials|top|topics|material|statistics)$/.test(u.hash))) return false
    if (referrer) {
      const r = new URL(referrer)
      if (r.search || r.hash || (r.pathname !== '/' &&
          (r.origin !== origin || !paths.has(r.pathname)))) return false
    }
    return true
  } catch { return false }
}

export function allowed() {
  return eligible(location.href, document.referrer, preference())
}

export function publicView(event) {
  if (event.type !== 'pageview' || !allowed()) return null
  return { type: 'pageview', url: origin + location.pathname }
}

export function counterBody(lang, id, step) {
  if (!tools.has(id) || !['de','en'].includes(lang) || !['start','result','share'].includes(step)) return null
  return JSON.stringify({ p_lang: lang, p_page: id, p_step: step })
}

// One funnel per loaded tool. Resetting prevents sample interactions from
// advancing it. A language switch keeps the language of the first real edit.
export function funnel(send) {
  let language, active = false, result = false, shared = false
  return {
    edit(lang) {
      active = true
      if (!language) {
        language = lang
        send(language, 'start')
      }
    },
    valid() {
      if (!active || result) return
      result = true
      send(language, 'result')
    },
    share() {
      if (!active || shared) return
      this.valid()
      shared = true
      send(language, 'share')
    },
    reset() { active = false },
  }
}
