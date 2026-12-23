import { anonKey, url } from '../src/lib/publicConfig.js'
import { getStatement, readToken } from './statement.js'

const token = readToken(location)
if (location.hash || location.search) history.replaceState(null, '', location.pathname)
const el = id => document.getElementById(id)
let english = !navigator.language.toLowerCase().startsWith('de')
const t = (de, en) => english ? en : de
let state = 'loading'
let data
let refreshTimer
let controller

function render() {
  const locale = english ? 'en-GB' : 'de-DE'
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' })
  const day = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })
  document.documentElement.lang = english ? 'en' : 'de'
  document.title = t('Deine Abrechnung', 'Your statement') + ' · Equa'
  el('language').lang = t('en', 'de')
  el('language').textContent = t('EN', 'DE')
  el('language').setAttribute('aria-label', t('English', 'Deutsch'))
  el('privacy').href = (english ? '/en/' : '/') + 'app-datenschutz/#gaeste'
  el('legal').href = (english ? '/en/' : '/') + 'impressum/'
  el('privacy').textContent = t('Datenschutz', 'Privacy')
  el('legal').textContent = t('Impressum', 'Legal notice')
  el('heading').querySelector('span').textContent = t('Deine', 'Your')
  el('heading').querySelector('em').textContent = t('Abrechnung', 'statement')
  el('receipt').hidden = !data
  el('note').textContent = ''
  el('items').replaceChildren()
  el('balance').textContent = ''
  el('count').textContent = ''
  el('balanceLabel').textContent = ''
  el('retry').hidden = state === 'loading' || state === 'closed'
  el('retry').querySelector('span').textContent = state === 'error' ? t('Erneut versuchen', 'Try again') : t('Aktualisieren', 'Refresh')
  el('status').textContent = {
    loading: t('Abrechnung wird geladen …', 'Loading statement…'),
    error: t('Wir konnten deine Abrechnung gerade nicht laden. Bitte prüfe deine Verbindung.', 'We could not load your statement. Please check your connection.'),
    closed: t('Dieser Link ist nicht mehr verfügbar. Bitte frag die Person, die ihn dir geschickt hat, nach einem neuen Link.', 'This link is unavailable. Please ask the sender for a new link.'),
    ready: '',
  }[state]
  if (!data) return
  const { balance, items, expires } = data
  el('balanceLabel').textContent = balance > 0 ? t('Du schuldest', 'You owe')
    : balance < 0 ? t('Du bekommst', 'You are owed') : t('Alles ausgeglichen', 'All settled')
  el('balance').textContent = money.format(Math.abs(balance) / 100)
  el('count').textContent = items.length + ' ' + (items.length === 1 ? t('Ausgabe', 'expense') : t('Ausgaben', 'expenses'))
  el('itemsLabel').textContent = t('Deine Anteile', 'Your shares')
  for (const { title, date, settled, cents } of items) {
    const row = document.createElement('li')
    const name = document.createElement('strong')
    const detail = document.createElement('small')
    const amount = document.createElement('span')
    const paid = settled || cents === 0
    name.textContent = title
    const status = paid ? t('Ausgeglichen', 'Settled') : cents < 0 ? t('Für dich offen', 'Owed to you') : t('Offen', 'Unpaid')
    const badge = document.createElement('span')
    badge.textContent = status
    if (date) detail.append(day.format(new Date(date)) + ' · ')
    detail.append(badge)
    amount.textContent = (cents < 0 ? '+ ' : '') + money.format(Math.abs(cents) / 100)
    if (paid) row.className = 'settled'
    row.append(name, detail, amount)
    el('items').append(row)
  }
  const until = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(expires)
  el('note').textContent = t('Nur zum Lesen · Gültig bis ', 'View only · Expires ') + until
}

async function refresh(manual = false) {
  clearTimeout(refreshTimer)
  controller?.abort()
  el('retry').setAttribute('aria-busy', 'true')
  el('feedback').textContent = ''
  const current = new AbortController()
  controller = current
  const timeout = setTimeout(() => current.abort(), 10000)
  try {
    const result = await getStatement(token, { url, anonKey }, current.signal)
    if (controller !== current) return
    data = result
    state = data ? 'ready' : 'closed'
  } catch {
    if (controller !== current) return
    data = null
    state = 'error'
  } finally {
    clearTimeout(timeout)
  }
  render()
  el('retry').removeAttribute('aria-busy')
  if (manual && data) el('feedback').textContent = t('Abrechnung aktualisiert', 'Statement updated')
  if (data) refreshTimer = setTimeout(() => {
    if (Date.now() >= data.expires) {
      data = null
      state = 'closed'
      render()
    } else refresh()
  }, Math.min(60000, data.expires - Date.now()))
}

function hide() {
  clearTimeout(refreshTimer)
  controller?.abort()
  controller = null
  data = null
  state = 'loading'
  render()
}
el('language').onclick = () => { english = !english; render() }
el('retry').onclick = () => refresh(true)
document.addEventListener('visibilitychange', () => document.hidden ? hide() : refresh())
window.addEventListener('pagehide', hide)
window.addEventListener('pageshow', event => { if (event.persisted) refresh() })
render()
refresh()
