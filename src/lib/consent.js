// Bump on material changes to the banner, purposes or recipients.
export const policyVersion = 2
export const preferenceKey = 'equa-privacy'
const legacyKey = 'equa-statistics-v1'
const maxRecords = 10
let storageFailed = false

function validRecord(entry) {
  return (
    entry?.version === policyVersion &&
    (entry.lang === 'de' || entry.lang === 'en') &&
    typeof entry.visits === 'boolean' &&
    typeof entry.calculators === 'boolean' &&
    entry.necessary === true &&
    typeof entry.time === 'string' &&
    Number.isFinite(Date.parse(entry.time)) &&
    new Date(entry.time).toISOString() === entry.time
  )
}

export function records(raw) {
  try {
    const history = JSON.parse(raw)
    if (Array.isArray(history) && history.length <= maxRecords && history.every(validRecord))
      return history
  } catch {
    /* Unreadable records never grant permission. */
  }
  return []
}

// A primitive snapshot stays stable for useSyncExternalStore, including across tabs.
export function snapshot() {
  if (storageFailed) return 'unavailable'
  try {
    const raw = localStorage.getItem(preferenceKey)
    if (raw !== null) return raw
    // Keep an old refusal, but do not infer granular consent or invent a date.
    return localStorage.getItem(legacyKey) === 'no' ? 'declined' : ''
  } catch {
    return 'unavailable'
  }
}

export function preference(purpose) {
  if (purpose !== 'visits' && purpose !== 'calculators') return 'no'
  return records(snapshot()).at(-1)?.[purpose] === true ? 'yes' : 'no'
}

export function subscribe(change) {
  window.addEventListener('storage', change)
  window.addEventListener('equa-preference', change)
  window.addEventListener('pageshow', change)
  return () => {
    window.removeEventListener('storage', change)
    window.removeEventListener('equa-preference', change)
    window.removeEventListener('pageshow', change)
  }
}

export function saveChoice(lang, visits, calculators) {
  const entry = {
    version: policyVersion,
    time: new Date().toISOString(),
    lang,
    necessary: true,
    visits,
    calculators,
  }
  if (!validRecord(entry)) throw new TypeError('Invalid privacy choice')
  const history = records(snapshot()).slice(1 - maxRecords)
  try {
    localStorage.setItem(preferenceKey, JSON.stringify([...history, entry]))
    storageFailed = false
  } catch {
    // A failed withdrawal must not leave the old opt-in active.
    storageFailed = true
    try {
      localStorage.removeItem(preferenceKey)
    } catch {
      /* Storage is disabled. */
    }
  }
  try {
    localStorage.removeItem(legacyKey)
  } catch {
    /* No legacy grants are accepted. */
  }
  window.dispatchEvent(new Event('equa-preference'))
}
