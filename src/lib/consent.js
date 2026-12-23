// A material change requires a new grant. Never infer consent from an old version.
export const policyVersion = 3
export const preferenceKey = 'equa-privacy'
const legacyKey = 'equa-statistics-v1'
const legacyEnd = Date.parse('2027-06-22T00:00:00Z')
export const choiceLifetime = 180 * 86400000
let storageFailed = false

function validRecord(entry, now) {
  const time = Date.parse(entry?.time)
  const refusal = entry?.visits === false && entry?.calculators === false
  return (
    (entry?.version === policyVersion || (entry?.version === 2 && refusal)) &&
    (entry.lang === 'de' || entry.lang === 'en') &&
    typeof entry.visits === 'boolean' &&
    typeof entry.calculators === 'boolean' &&
    entry.necessary === true &&
    typeof entry.time === 'string' &&
    Number.isFinite(time) &&
    new Date(time).toISOString() === entry.time &&
    time <= now &&
    now < time + choiceLifetime
  )
}

export function records(raw, now = Date.now()) {
  if (!raw || raw === 'declined' || raw === 'unavailable') return []
  try {
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) return []
    const entry = list.at(-1)
    if (!validRecord(entry, now)) return []
    // A previous history can only carry a refusal forward.
    if (list.length !== 1 && entry.version !== 2) return []
    return [entry]
  } catch {
    return []
  }
}

function read() {
  const raw = localStorage.getItem(preferenceKey)
  if (raw !== null) return raw
  return localStorage.getItem(legacyKey) === 'no' && Date.now() < legacyEnd ? 'declined' : ''
}

export function snapshot() {
  if (storageFailed) return 'unavailable'
  try {
    const raw = read()
    return raw === 'declined' || records(raw).length ? raw : ''
  } catch {
    return 'unavailable'
  }
}

export function preference(purpose) {
  if (purpose !== 'visits' && purpose !== 'calculators') return 'no'
  return records(snapshot())[0]?.[purpose] === true ? 'yes' : 'no'
}

export function pruneChoices() {
  try {
    localStorage.removeItem('equa-lang')
    const raw = read()
    if (raw === 'declined') return legacyEnd
    localStorage.removeItem(legacyKey)
    const current = records(raw)
    if (!current.length) {
      if (raw) localStorage.removeItem(preferenceKey)
      return null
    }
    const clean = JSON.stringify(current)
    if (raw !== clean) localStorage.setItem(preferenceKey, clean)
    return Date.parse(current[0].time) + choiceLifetime
  } catch {
    storageFailed = true
    return null
  }
}

// Never rely on timers alone: preference() checks expiry before every request.
export function subscribe(change) {
  let timer
  function refresh() {
    clearTimeout(timer)
    const expiry = pruneChoices()
    if (expiry) timer = setTimeout(refresh, Math.max(1, Math.min(expiry - Date.now(), 2147483647)))
    change()
  }
  refresh()
  window.addEventListener('storage', refresh)
  window.addEventListener('equa-preference', refresh)
  window.addEventListener('pageshow', refresh)
  return () => {
    clearTimeout(timer)
    window.removeEventListener('storage', refresh)
    window.removeEventListener('equa-preference', refresh)
    window.removeEventListener('pageshow', refresh)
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
  if (!validRecord(entry, Date.now())) throw new TypeError('Invalid privacy choice')
  try {
    localStorage.setItem(preferenceKey, JSON.stringify([entry]))
    storageFailed = false
  } catch {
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
