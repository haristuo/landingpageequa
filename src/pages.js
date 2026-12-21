import { guides } from './guides.js'
// Route, navigation label, heading, introduction. German first, then English.
export const pages = {
  'equa-split': [
    ['Equa Split', 'Equa Split'],
    ['Was teilt |ihr heute?', 'What are you |splitting?'],
    [
      'Mit Equa Split findest du den passenden Rechner für euren Tisch, eure Reise oder eure WG. Kostenlos auf useequa.com, ohne Anmeldung.',
      'Find an Equa Split calculator for your table, trip or home. Free on useequa.com, no account needed.',
    ],
  ],
  ...Object.fromEntries(Object.entries(guides).map(([id, guide]) => [id, guide.page])),
  rechner: [
    ['Kostenlose Rechner', 'Free calculators'],
    ['Wer zahlt |wem?', 'Who owes |whom?'],
    [
      'Probier die Bootstour aus oder starte eine eigene Abrechnung. Alle Rechner funktionieren kostenlos und ohne Konto.',
      'Try the boat trip or start your own split. Every calculator is free to use without an account.',
    ],
  ],
  reisen: [
    ['Reisekosten', 'Travel'],
    ['Ein Tag am |Meer.', 'A day at |sea.'],
    [
      'Liv bucht das Boot, Ben übernimmt das Essen und Ada das Taxi. Trag eure Reisekosten ein und sieh, wer noch etwas bekommt.',
      'Liv books the boat, Ben covers dinner and Ada pays for the taxi. Enter your travel expenses to see who gets money back.',
    ],
  ],
  paare: [
    ['Für Paare', 'Couples'],
    ['Deins, meins, |unseres.', 'Yours, mine, |ours.'],
    [
      'Eine Person zahlt den Einkauf, die andere das Abendessen. Teilt die Kosten für zwei und verrechnet beide Zahlungen.',
      'One of you buys groceries, the other pays for dinner. Split the costs for two and offset what you each paid.',
    ],
  ],
  wg: [
    ['Für WGs', 'Flatmates'],
    ['Eine WG, |eine Rechnung.', 'One flat, |one bill.'],
    [
      'Wer hat den Strom bezahlt und wer das Waschmittel? Wähle für jede Ausgabe aus, wer sich beteiligt.',
      'Who paid for electricity and who bought detergent? Choose who shares each expense.',
    ],
  ],
  restaurant: [
    ['Restaurant & Trinkgeld', 'Dinner & tip'],
    ['Getrennt oder |zusammen?', 'Together or |separate?'],
    [
      'Ordne Gerichte den Gästen zu und ergänze das Trinkgeld. Wer nur ein Getränk hatte, zahlt auch nur dafür.',
      'Assign each dish to your guests and add a tip. Anyone who only had a drink pays just for that.',
    ],
  ],
  miete: [
    ['WG-Mietrechner', 'Rent calculator'],
    ['Wie viel kostet |mein Zimmer?', 'What’s my |rent?'],
    [
      'Wir teilen die Kaltmiete nach Fläche auf. Gemeinschaftsflächen und Nebenkosten zählen für alle zu gleichen Teilen.',
      'We split rent by floor area. Everyone gets an equal share of common space and utilities.',
    ],
  ],
  'ueber-uns': [
    ['Über uns', 'About us'],
    ['Der Tag bleibt. |Die Rechnung geht.', 'Keep the day. |Settle the bill.'],
    [
      'Equa entsteht in München für alle, die sich nach dem Urlaub lieber an den Sprung ins Wasser erinnern als an offene Beträge.',
      'We’re building Equa in Munich for people who would rather remember the dive than the outstanding bills.',
    ],
  ],
  hilfe: [
    ['FAQ & Hilfe', 'FAQ & help'],
    ['Noch |Fragen?', 'Any |questions?'],
    [
      'Hier findest du Antworten zum Rechner, zur Warteliste und zur iOS-App.',
      'Find answers about the calculators, the waitlist and the iOS app.',
    ],
  ],
  pro: [
    ['Equa Pro', 'Equa Pro'],
    ['Aus dem Beleg |zur Rechnung.', 'From receipt |to split.'],
    [
      'Ein langer Kassenbon, fünf Freunde und zwei geteilte Vorspeisen. Dafür entwickeln wir Equa Pro.',
      'A long receipt, five friends and two shared starters. That’s what we’re building Equa Pro for.',
    ],
  ],
  'splitwise-alternative': [
    ['Splitwise-Alternative', 'Splitwise alternative'],
    ['Eine Alternative zu |Splitwise.', 'An alternative to |Splitwise.'],
    [
      'Für ein Wochenende mit Freunden reicht oft eine einmalige Abrechnung. Hier kannst du sie direkt im Browser erstellen.',
      'For a weekend away, a one-off settlement can be enough. Try it directly in your browser.',
    ],
  ],
  'tricount-alternative': [
    ['Tricount-Alternative', 'Tricount alternative'],
    ['Eine Alternative zu |Tricount.', 'An alternative to |Tricount.'],
    [
      'Du hast alle Belege schon vor dir? Verteile die Kosten für eine Reise, zu zweit oder in der WG direkt auf dieser Seite.',
      'Already have all the receipts? Split costs for a trip, as a couple or with flatmates right here.',
    ],
  ],
  datenschutz: [
    ['Datenschutz', 'Privacy'],
    ['Deine |Daten.', 'Your |data.'],
    [
      'Diese Hinweise gelten für useequa.com, die Rechner und die Warteliste.',
      'This notice covers useequa.com, its calculators and the waitlist.',
    ],
  ],
  impressum: [
    ['Impressum', 'Legal notice'],
    ['Impressum', 'Legal notice'],
    [
      'Angaben gemäß § 5 DDG für useequa.com.',
      'Provider information for useequa.com under section 5 DDG.',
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
