import { anonKey, url } from '../src/lib/publicConfig.js'
import { readLink, confirmChange } from './confirmation.js'

import { mailAction, readMailLink } from '../src/lib/mail.js'

const link = readMailLink(window.location) || readLink(window.location)
if (location.hash || location.search) history.replaceState(null, '', location.pathname)
let state = link.state
let en = link.en || false
const words = {
  join: [
    ['Zum Start', 'dabei sein.', 'Du erhältst eine E-Mail, sobald Equa fürs iPhone startet.', 'Eintrag bestätigen'],
    ['Join the', 'waitlist.', 'We’ll email you once when Equa launches on iPhone.', 'Confirm signup'],
  ],
  news: [
    ['Start und', 'Neuigkeiten.', 'Du erhältst die Startinfo und regelmäßige Produktupdates per E-Mail. Du kannst dich jederzeit abmelden.', 'Beides bestätigen'],
    ['Launch and', 'updates.', 'Get a launch email and regular product updates. You can unsubscribe at any time.', 'Confirm both'],
  ],
  joined: [
    ['Du bist', 'dabei.', 'Deine E-Mail-Adresse ist bestätigt. Wir melden uns, wenn Equa fürs iPhone startet.'],
    ['You’re', 'on the list.', 'Email confirmed. We’ll be in touch when Equa launches on iPhone.'],
  ],
  leave: [
    ['Warteliste', 'verlassen?', 'Damit bestellst du die Startinfo und alle Produktupdates der Warteliste ab.', 'Abmelden'],
    ['Leave the', 'waitlist?', 'This stops your launch email and all waitlist updates.', 'Unsubscribe'],
  ],
  stop: [
    ['App-Mails', 'abbestellen?', 'Damit schaltest du alle optionalen App-Mails aus. Konto- und Sicherheitsmails bleiben aktiv. Einzelne Themen kannst du im Profil auswählen.', 'Optionale Mails abbestellen'],
    ['Turn off', 'app emails?', 'This stops all optional app emails. Account and security emails stay on. You can edit individual topics in your profile.', 'Stop optional emails'],
  ],
  stopped: [
    ['Du bist', 'abgemeldet.', 'Deine Auswahl wurde gespeichert. Du kannst diese Seite schließen.'],
    ['You’re', 'unsubscribed.', 'Your preference has been saved. You can close this page.'],
  ],
  invalid: [
    ['Link nicht mehr', 'gültig.', 'Der Link ist abgelaufen oder wurde schon verwendet. Bei Fragen helfen wir dir gerne.'],
    ['Link no longer', 'valid.', 'This link has expired or was already used. Get in touch if you need help.'],
  ],
  home: [
    ['Dein Konto', 'bei Equa.', 'Öffne den Link in deiner aktuellen Equa-Mail, um eine Adresse zu bestätigen.'],
    ['Your account', 'at Equa.', 'Open the link in your latest Equa email to confirm an address.'],
  ],
  bisher: [
    ['Bisherige Adresse', 'bestätigen.', 'Du möchtest deine E-Mail-Adresse bei Equa wechseln? Bestätige hier, dass du den Wechsel angefordert hast.', 'Wechsel bestätigen'],
    ['Current address', 'confirmation.', 'Confirm that you requested a new email address for your Equa account.', 'Confirm change'],
  ],
  neu: [
    ['Neue Adresse', 'bestätigen.', 'Mit dieser E-Mail-Adresse meldest du dich künftig bei Equa an. Bestätige sie nur, wenn du den Wechsel selbst angefordert hast.', 'Neue Adresse bestätigen'],
    ['New address', 'confirmation.', 'This will be your new Equa sign-in email. Only confirm if you requested the change.', 'Confirm new address'],
  ],
  pending: [
    ['Eine Adresse', 'bestätigt.', 'Öffne jetzt die Equa-Mail im anderen Postfach und bestätige auch dort den Wechsel. Bis dahin gilt deine bisherige Adresse.'],
    ['One address', 'confirmed.', 'Open the Equa email in your other inbox and confirm there too. Your current address still works until then.'],
  ],
  done: [
    ['Adresse', 'geändert.', 'Beide Adressen sind bestätigt. Melde dich ab jetzt mit deiner neuen E-Mail-Adresse bei Equa an. Du kannst diese Seite schließen.'],
    ['Address', 'updated.', 'Both addresses are confirmed. Sign in to Equa with your new email address. You can close this page.'],
  ],
  expired: [
    ['Link nicht mehr', 'gültig.', 'Der Link wurde schon benutzt oder ist abgelaufen. Prüfe, ob im anderen Postfach noch eine Bestätigung aussteht. Fordere bei Bedarf einen neuen Wechsel an.'],
    ['Link no longer', 'valid.', 'The link has been used or has expired. Check your other inbox for a pending confirmation or request the change again.'],
  ],
  unknown: [
    ['Status', 'unklar.', 'Öffne Equa und prüfe deine Kontoadresse. Wenn du Hilfe brauchst, melde dich bei uns.'],
    ['Status', 'unknown.', 'Check your email address in Equa. Contact us if you need help.'],
  ],
  limited: [
    ['Kurze', 'Pause.', 'Bitte warte einen Moment und versuche es dann erneut.', 'Nochmal versuchen'],
    ['Take a', 'moment.', 'Please wait a moment before trying again.', 'Try again'],
  ],
  retry: [
    ['Verbindung', 'unterbrochen.', 'Wir konnten die Bestätigung nicht prüfen. Schau nach deiner Internetverbindung und versuche es erneut.', 'Nochmal versuchen'],
    ['Connection', 'interrupted.', 'We could not check the confirmation. Check your connection and try again.', 'Try again'],
  ],
}
const el = selector => document.querySelector(selector)
const submit = el('#confirm')
const language = el('#language')
function render() {
  const [title, accent, body, action] = words[state][Number(en)]
  document.documentElement.lang = en ? 'en' : 'de'
  document.title = title + ' ' + accent + ' · Equa'
  language.textContent = en ? 'DE' : 'EN'
  language.lang = en ? 'de' : 'en'
  language.setAttribute('aria-label', en ? 'Deutsch' : 'English')
  el('#label').textContent = link.action ? (en ? 'Email preferences' : 'E-Mails') : (en ? 'Account security' : 'Kontosicherheit')
  el('h1 span').textContent = title
  el('h1 em').textContent = accent
  el('#detail').textContent = body
  el('#support').textContent = en ? 'Help' : 'Hilfe'
  el('#legal').textContent = en ? 'Legal notice' : 'Impressum'
  el('#privacy').href = (en ? '/en/' : '/') + 'datenschutz/#konto'
  el('#legal').href = (en ? '/en/' : '/') + 'impressum/'
  el('#privacy').textContent = en ? 'Privacy' : 'Datenschutz'
  el('#home').hidden = Boolean(action)
  el('#home').textContent = en ? 'Visit Equa' : 'Zur Equa-Website'
  submit.hidden = !action
  submit.textContent = submit.disabled ? (en ? 'Checking…' : 'Wird geprüft…') : action || ''
}
language.onclick = () => { en = !en; render() }
submit.onclick = async () => {
  if (!link.hash || submit.disabled) return
  submit.disabled = true
  render()
  state = link.action
    ? await mailAction({ action:link.action, code:link.hash }, { url, anonKey })
    : await confirmChange(link.hash, { url, anonKey })
  if (!['limited', 'retry'].includes(state)) delete link.hash
  submit.disabled = false
  render()
}
render()

// Another email link may reuse this same tab. Re-read the new fragment in a
// fresh document, without submitting either action on navigation.
window.addEventListener('hashchange', () => {
  if (location.hash) location.reload()
})
