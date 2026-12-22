import { flushSync } from 'react-dom'

// Reuse the two formatters across keystrokes, participants and summaries.
const money = ['de-DE', 'en-IE'].map(locale =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }))
export const euroFormatter = de => cents => money[de ? 0 : 1].format(cents / 100)

// Focus while the user's tap is still active, so mobile keyboards can open
// immediately. Restrict lookup to this calculator and leave native selects alone.
export function addAndFocus(event, update, selector) {
  const ledger = event.currentTarget.closest('.ledger')
  flushSync(update)
  const fields = ledger.querySelectorAll(selector)
  fields[fields.length - 1]?.focus()
}

export function advanceField(event) {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.target.tagName !== 'INPUT') return
  const fields = Array.from(event.currentTarget.querySelectorAll('input'))
  const next = fields[fields.indexOf(event.target) + 1]
  event.preventDefault()
  if (next) next.focus()
  else moveTo(event, '.bill')
}

export function moveTo(event, selector) {
  const target = event.currentTarget.closest('.calc').querySelector(selector)
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}
