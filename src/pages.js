import { guides } from './guides.js'
// Route, navigation label, heading, introduction. German first, then English.
export const pages = {
  'equa-split': [
    ['Equa Split', 'Equa Split'],
    ['Was teilt |ihr heute?', 'What are you |splitting?'],
    [
      'Ob eine Pizza für zwei oder ein Ferienhaus für acht, hier findest du den passenden Rechner. Alle funktionieren kostenlos im Browser, ohne Konto.',
      'From pizza for two to a holiday home for eight, choose a calculator for your group. All Equa calculators are free to use online without an account.',
    ],
  ],
  ...Object.fromEntries(Object.entries(guides).map(([id, guide]) => [id, guide.page])),
  rechner: [
    ['Kostenlose Rechner', 'Free calculators'],
    ['Wer zahlt |wem?', 'Who owes |whom?'],
    [
      'Mehrere Freunde haben bezahlt? Trag eure Ausgaben ein und wähle pro Posten aus, wer dabei war. Equa berechnet, wer wem noch Geld schuldet.',
      'Several friends paid for the group? Enter each expense, choose who shared it and see who needs to pay whom. No sign-up needed.',
    ],
  ],
  reisen: [
    ['Reisekosten', 'Travel'],
    ['Ein Tag am |Meer.', 'A day at |sea.'],
    [
      'Rechne euren Urlaub mit Freunden ab. Trage Unterkunft, Essen und Ausflüge ein und teile die Kosten jeder Aktivität nur mit denen, die dabei waren.',
      'Settle up after a group trip. Split accommodation, meals and activities among the people who joined in, even if a different friend paid each time.',
    ],
  ],
  paare: [
    ['Für Paare', 'Couples'],
    ['Deins, meins, |unseres.', 'Yours, mine, |ours.'],
    [
      'Teilt eure Ausgaben zu zweit. Tragt ein, wer den Einkauf oder das Essen bezahlt hat. Equa berechnet, wie ihr die Kosten 50/50 ausgleicht.',
      'Split shared expenses 50/50 with your partner. Enter what each of you paid for groceries, meals or a trip to see who owes the difference.',
    ],
  ],
  wg: [
    ['Für WGs', 'Flatmates'],
    ['Eine WG, |eine Rechnung.', 'One flat, |one bill.'],
    [
      'Teilt Strom und Waschmittel in der ganzen WG, den Kaffee nur zu zweit. Der WG-Rechner zeigt, wer welchen Anteil zahlt und wer Geld zurückbekommt.',
      'Share electricity and detergent across the flat, then split coffee between just two people. See each flatmate’s share and who needs paying back.',
    ],
  ],
  restaurant: [
    ['Restaurant & Trinkgeld', 'Dinner & tip'],
    ['Getrennt oder |zusammen?', 'Together or |separate?'],
    [
      'Teile die Restaurantrechnung nach Bestellung. Wähle pro Gericht und Getränk die Gäste aus. Equa verteilt das Trinkgeld im Verhältnis zu ihren Anteilen.',
      'Split the bill by what each guest ordered. Assign shared dishes and drinks to the right people and divide the tip in proportion to each person’s share.',
    ],
  ],
  miete: [
    ['WG-Mietrechner', 'Rent calculator'],
    ['Wie viel kostet |mein Zimmer?', 'What’s my |rent?'],
    [
      'Berechne die WG-Miete nach Zimmergröße. Gib Kaltmiete, Nebenkosten und Flächen ein. Der Rechner teilt Gemeinschaftsräume und Nebenkosten gleich auf.',
      'Calculate rent by bedroom size. Enter the rent, utilities and floor areas to give each flatmate an equal share of common space and bills.',
    ],
  ],
  'ueber-uns': [
    ['Über uns', 'About us'],
    ['Der Tag bleibt. |Die Rechnung geht.', 'Keep the day. |Settle the bill.'],
    [
      'Haris Turko entwickelt Equa in München. Mit Equa seht ihr nach dem Urlaub, wer noch Geld zurückbekommt und wer wem etwas schuldet.',
      'Haris Turko is building Equa in Munich for friends who would rather remember the trip than keep track of who paid for every meal.',
    ],
  ],
  hilfe: [
    ['FAQ & Hilfe', 'FAQ & help'],
    ['Noch |Fragen?', 'Any |questions?'],
    [
      'Wie startest du eine Abrechnung, wohin geht der letzte Cent und wie teilst du das Ergebnis? Hier findest du Hilfe zu den Equa-Rechnern und zur iPhone-App.',
      'Learn how to split a bill in Equa, check rounding, share your results and contact support. Find out what works in the browser and what’s coming to iPhone.',
    ],
  ],
  pro: [
    ['Equa Pro', 'Equa Pro'],
    ['Aus dem Beleg |zur Rechnung.', 'From receipt |to split.'],
    [
      'Für Equa Pro planen wir einen Belegscanner und eine Währungsumrechnung. Rechnungen kannst du heute schon kostenlos im Browser von Hand aufteilen.',
      'Receipt scanning and currency conversion are planned for Equa Pro. You can already enter a bill by hand and split it for free in your browser.',
    ],
  ],
  'splitwise-alternative': [
    ['Splitwise-Alternative', 'Splitwise alternative'],
    ['Eine Alternative zu |Splitwise.', 'An alternative to |Splitwise.'],
    [
      'Ein Abendessen, ein Taxi und zwei Leute, die bezahlt haben. Rechne den Abend mit Equa kostenlos im Browser ab und schick das Ergebnis in den Gruppenchat.',
      'One dinner, a taxi and two friends who paid. Use Equa as a free Splitwise alternative for a one-off bill and send the result to your group chat.',
    ],
  ],
  'tricount-alternative': [
    ['Tricount-Alternative', 'Tricount alternative'],
    ['Eine Alternative zu |Tricount.', 'An alternative to |Tricount.'],
    [
      'Alle Reisebelege liegen vor? Mit Equa kannst du die Urlaubskosten ohne Anmeldung verrechnen und die offenen Beträge als Nachricht teilen.',
      'Have all your trip receipts? Use Equa as a Tricount alternative to settle travel costs in one sitting and share the balances without signing up.',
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
    ['ueber-uns', 'pro', 'hilfe'],
  ],
  [
    ['Vergleichen', 'Compare'],
    ['splitwise-alternative', 'tricount-alternative'],
  ],
  [
    ['Rechtliches', 'Legal'],
    ['datenschutz', 'impressum'],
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
    ],
  ],
  [
    ['Essen & Feiern', 'Food & parties'],
    ['restaurant', 'brunch', 'lieferdienst', 'grillabend', 'geburtstag', 'geschenk-aufteilen'],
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
      'rechner',
    ],
  ],
]
