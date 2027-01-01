import { blogPages } from './blog.js'
import { films } from './films.js'
import { library } from './library.js'
import { guides } from './guides.js'
// Route, navigation label, heading, introduction. German first, then English.
export const pages = {
  ...blogPages,
  ...Object.fromEntries(Object.values(films).map(({ slug, label, story, description }) =>
    [slug, [label, story.film, description]])),
  'equa-split': [
    ['Equa Split', 'Equa Split'],
    ['Was teilt |ihr heute?', 'What are you |splitting?'],
    [
      'Wähle aus 29 kostenlosen Rechnern für gemeinsame Ausgaben. Vom Essen zu zweit bis zum Ferienhaus für acht rechnest du direkt im Browser ohne Anmeldung.',
      'Choose from 29 free bill splitters for meals, trips and shared living costs. Split a pizza for two or a holiday home for eight online without signing up.',
    ],
  ],
  ...Object.fromEntries(Object.entries({...guides, ...library}).map(([id, guide]) => [id, guide.page])),
  rechner: [
    ['Gruppenrechner', 'Group calculator'],
    ['Wer zahlt |wem?', 'Who owes |whom?'],
    [
      'Mehrere Leute haben bezahlt? Trag für jede Ausgabe ein, wer sie bezahlt hat und wer dabei war. Du siehst ohne Anmeldung, wer wem wie viel überweist.',
      'Several people paid different bills? Enter who paid and who shared each expense. See who owes whom and share the result for free without signing up.',
    ],
  ],
  reisen: [
    ['Reisekosten teilen', 'Split trip expenses'],
    ['Ein Tag am |Meer.', 'A day at |sea.'],
    [
      'Teile eure Reisekosten ohne Anmeldung. Trage für Unterkunft, Essen und Ausflüge jeweils ein, wer gezahlt hat und wer dabei war. So rechnet ihr den Urlaub ab.',
      'Split travel expenses with friends without signing up. Enter who paid for each stay, meal or activity and select only the people who joined in.',
    ],
  ],
  paare: [
    ['Ausgaben zu zweit', 'Couples’ expenses'],
    ['Deins, meins, |unseres.', 'Yours, mine, |ours.'],
    [
      'Du hast den Einkauf bezahlt, dein Partner das Essen? Trag beide Beträge ein und sieh, wer wem wie viel überweist, damit jeder die Hälfte zahlt.',
      'You paid for groceries and your partner paid for dinner. Enter both amounts to see who owes whom and how much to transfer for a 50/50 split.',
    ],
  ],
  wg: [
    ['WG-Kosten teilen', 'Split household bills'],
    ['Eine WG, |eine Rechnung.', 'One flat, |one bill.'],
    [
      'Teile laufende WG-Kosten wie Strom und Einkäufe. Wähle pro Ausgabe die Mitbewohner aus, die sich beteiligen. So zahlen nur die Kaffeetrinker den Kaffee.',
      'Split household bills with flatmates. Share electricity and detergent across the flat, charge coffee only to those who drink it and see who gets paid back.',
    ],
  ],
  restaurant: [
    ['Restaurant & Trinkgeld', 'Restaurant bill & tip'],
    ['Getrennt oder |zusammen?', 'Together or |separate?'],
    [
      'Teile die Restaurantrechnung nach Bestellung auf. Wähle für jedes Gericht und Getränk die Gäste aus. Equa verteilt das Trinkgeld anteilig.',
      'Split a restaurant bill by item. Select the guests who shared each dish or drink and split the tip in proportion to what each person ordered.',
    ],
  ],
  miete: [
    ['WG-Mietrechner', 'Rent calculator'],
    ['Wie viel kostet |mein Zimmer?', 'What’s my |rent?'],
    [
      'Wie viel kostet das größere WG-Zimmer? Gib Kaltmiete und Zimmergrößen ein. Der Rechner teilt Gemeinschaftsfläche und Nebenkosten gleich auf alle auf.',
      'How much more should the bigger room cost? Enter rent and bedroom sizes. The calculator divides shared space and utilities equally among flatmates.',
    ],
  ],
  'ueber-uns': [
    ['Über uns', 'About us'],
    ['Der Tag bleibt. |Die Rechnung geht.', 'Keep the day. |Settle the bill.'],
    [
      'Equa entsteht in München. Nach dem Urlaub seht ihr auf einen Blick, wer wem noch Geld schuldet. Probiert die kostenlosen Rechner direkt aus.',
      'We’re building Equa in Munich. After a trip, see who owes whom and how much. Try our free calculators without signing up.',
    ],
  ],
  hilfe: [
    ['FAQ & Hilfe', 'FAQ & help'],
    ['Noch |Fragen?', 'Any |questions?'],
    [
      'Wie startest du eine Abrechnung, wohin geht der letzte Cent und wie teilst du das Ergebnis? Hier findest du Hilfe zu den Equa-Rechnern und zur App für iPhone und Android.',
      'Learn how to split a bill in Equa, check rounding, share your results and contact support. Find out what works in the browser and what’s coming to iPhone and Android.',
    ],
  ],
  pro: [
    ['Equa Pro', 'Equa Pro'],
    ['Equa |Pro.', 'Equa |Pro.'],
    [
      'Einen Bon scannen, einzelne Posten zuordnen und Beträge auf Reisen umrechnen. Probier aus, wie wir Equa Pro für dich entwickeln.',
      'Scan a receipt, assign individual items and convert expenses abroad. Try a preview of what we’re building for Equa Pro.',
    ],
  ],
  'splitwise-alternative': [
    ['Splitwise-Alternative', 'Splitwise alternative'],
    ['Eine Alternative zu |Splitwise.', 'An alternative to |Splitwise.'],
    [
      'Suchst du eine kostenlose Splitwise-Alternative ohne Anmeldung? Rechne Essen und Taxi im Browser ab und schick das Ergebnis in den Gruppenchat.',
      'One dinner, a taxi and two friends who paid. Use Equa as a free Splitwise alternative for a one-off bill and send the result to your group chat.',
    ],
  ],
  'tricount-alternative': [
    ['Tricount-Alternative', 'Tricount alternative'],
    ['Eine Alternative zu |Tricount.', 'An alternative to |Tricount.'],
    [
      'Eine Tricount-Alternative für das Ende der Reise. Rechne alle Belege ohne Anmeldung im Browser ab und teile die offenen Beträge als Nachricht.',
      'Have all your trip receipts? Use Equa as a Tricount alternative to settle travel costs in one sitting and share the balances without signing up.',
    ],
  ],
  nutzungsbedingungen: [
    ['Nutzungsbedingungen', 'Terms of Use'],
    ['Nutzungsbedingungen |für Equa.', 'Terms of Use |for Equa.'],
    ['Version 1', 'Version 1'],
  ],
  'app-datenschutz': [
    ['App-Datenschutz', 'App privacy'],
    ['Datenschutz |in der App.', 'Privacy |in the app.'],
    [
      'Wie Equa auf iPhone und Android mit deinen Daten umgeht, welche Angaben Gäste sehen und wie du dein Konto löschen kannst.',
      'How Equa handles your data on iPhone and Android, what guests can see and how to delete your account.',
    ],
  ],
  datenschutz: [
    ['Datenschutz', 'Privacy'],
    ['Deine |Daten.', 'Your |data.'],
    [
      'Was passiert mit Namen und Beträgen im Rechner? Hier erfährst du, welche Daten beim Besuch von useequa.com, beim Teilen und beim E-Mail-Versand anfallen.',
      'Find out how the calculators handle names and amounts, what happens when you share a result and how Equa processes website visits and email.',
    ],
  ],
  presse: [
    ['Presse', 'Press'],
    ['Equa für |Redaktionen.', 'Equa |press kit.'],
    [
      'Pressekontakt, Logo und Grafiken von Equa. Vergleiche an 126 Beispielen, wie eine spätere Anreise den Kostenanteil im Ferienhaus verändert.',
      'Equa press contact, logo and graphics. Explore 126 examples showing how arriving late affects a guest’s share of a holiday rental.',
    ],
  ],
  impressum: [
    ['Impressum', 'Legal notice'],
    ['Impressum', 'Legal notice'],
    [
      'Wer betreibt useequa.com? Hier findest du den Namen, die Anschrift in München und die E-Mail-Adresse des Anbieters gemäß § 5 DDG.',
      'Who runs useequa.com? Find the operator’s name, postal address in Munich and contact email under section 5 DDG.',
    ],
  ],
}
export const sections = [
  [
    ['Rechner', 'Calculators'],
    ['equa-split', 'rechner', 'restaurant', 'miete'],
  ],
  [
    ['Gemeinsam', 'Together'],
    ['reisen', 'paare', 'wg'],
  ],
  [
    ['Equa', 'Equa'],
    ['ueber-uns', 'pro', 'blog', 'hilfe', 'presse'],
  ],
  [
    ['Vergleichen', 'Compare'],
    ['splitwise-alternative', 'tricount-alternative'],
  ],
  [
    ['Rechtliches', 'Legal'],
    ['datenschutz', 'app-datenschutz', 'impressum', 'nutzungsbedingungen'],
  ],
]

export const topics = [
  [
    ['Unterwegs', 'Out and about'],
    [
      'reisen',
      'spritkosten-teilen',
      'taxi-teilen',
      'ferienhaus-kosten',
      'skiurlaub-kosten',
      'camping-kosten',
      'festival-kosten',
      'personennaechte',
      'fahrtkostenrechner',
      'reisekasse',
    ],
  ],
  [
    ['Essen & Feiern', 'Food & parties'],
    ['restaurant', 'brunch', 'lieferdienst', 'grillabend', 'geburtstag', 'geschenk-aufteilen', 'trinkgeldrechner', 'pfand-rechner'],
  ],
  [
    ['Im Alltag', 'Everyday life'],
    [
      'wg',
      'paare',
      'miete',
      'nebenkosten-wg',
      'umzugskosten',
      'einkauf-teilen',
      'sportplatz-kosten',
      'kosten-nach-einkommen',
      'kosten-nach-anteilen',
      'kosten-prozentual-teilen',
      'rechner',
    ],
  ],
]
