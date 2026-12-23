export const categories = {
  blog: ['Alle Artikel', 'All articles'],
  'blog/tag/vergleiche': ['Vergleiche', 'Comparisons'],
  'blog/tag/updates': ['Updates', 'Updates'],
  'blog/tag/tips': ['Tipps', 'Tips'],
  'blog/tag/stories': ['Stories', 'Stories'],
}

const descriptions = [
  ['Reisekasse, WG und Alltag. Hier findest du Rechenbeispiele, App-Vergleiche und Neues von Equa.', 'Trips, flatmates and everyday bills. Explore real examples, app comparisons and news from Equa.'],
  ['Splitwise, Tricount und Kittysplit im Vergleich mit Equa. Drei Abrechnungen zeigen, welches Werkzeug zu eurer Gruppe passt.', 'Compare Splitwise, Tricount and Kittysplit with Equa. Three worked examples help you pick a tool for your group.'],
  ['Ein Blick in die App und die kostenlosen Rechner, die du heute schon ausprobieren kannst.', 'Take a look inside the app and explore the free calculators you can try today.'],
  ['Praktische Rechenbeispiele für gemeinsame Reisen, geteilte Rechnungen und den Alltag in der WG.', 'Practical examples for shared trips, restaurant bills and life with flatmates.'],
  ['Vom Abendessen in Neapel bis zum Tassenpfand in München. Kleine Geschichten über Geld unter Freunden.', 'From dinner in Naples to a mug deposit in Munich. Short stories about money between friends.'],
]

export const posts = [
  {
    slug: 'tricount-roadtrip', tag: 'vergleiche', image: '/journal/kuestenstrasse.webp',
    title: ['Tricount oder Equa für den Roadtrip?', 'Tricount or Equa for a road trip?'],
    intro: ['Wer zahlt den Sprit, wenn jemand früher aussteigt? Wir teilen 156\u00a0€ für Benzin, Maut und Parken und vergleichen Tricount mit dem Equa-Webrechner.', 'Who covers fuel when a friend leaves early? We split €156 in petrol, tolls and parking and compare Tricount with the Equa web calculator.'],
    alt: ['Gelbes Cabrio auf der Küstenstraße bei Amalfi', 'Yellow convertible on the Amalfi coast road'],
    link: 'spritkosten-teilen', more: 'tricount-alternative', source: ['Tricount', 'https://www.tricount.com/'],
  },
  {
    slug: 'splitwise-wg-auszug', tag: 'vergleiche', image: '/journal/wg-schluessel.webp',
    title: ['Splitwise oder Equa beim WG-Auszug?', 'Splitwise or Equa when a flatmate moves out?'],
    intro: ['Die Stromrechnung kommt nach dem Auszug. So teilt ihr 180\u00a0€ zwischen vier Personen und entscheidet, ob ihr die laufende WG-Kasse noch braucht.', 'The electricity bill arrives after a flatmate moves out. Split €180 between four people and decide whether to keep using your shared ledger.'],
    alt: ['Schlüsselübergabe zwischen Umzugskartons in einer Berliner WG', 'Flatmates handing over a key between moving boxes in Berlin'],
    link: 'nebenkosten-wg', more: 'splitwise-alternative', source: ['Splitwise', 'https://www.splitwise.com/'],
  },
  {
    slug: 'taxi-mehrere-stopps', tag: 'tips', image: '/journal/nachtfahrt.webp',
    title: ['Ein Taxi, drei Stopps. Wer zahlt wie viel?', 'One taxi, three stops. Who pays what?'],
    intro: ['Das Taxameter zeigt erst 21\u00a0€, dann 35\u00a0€ und zuletzt 44\u00a0€. Mit drei Zahlen teilt ihr die Heimfahrt nach Ausstiegen, inklusive Trinkgeld.', 'The meter reads €21, then €35, then €44. Use three readings to split your taxi fare by drop-off and include a tip.'],
    alt: ['Ein Berliner Taxi im Regen bei Nacht', 'A Berlin taxi in the rain at night'],
    link: 'taxi-teilen', more: 'trinkgeldrechner',
  },
  {
    slug: 'kittysplit-festival', tag: 'vergleiche', image: '/journal/openair.webp',
    title: ['Kittysplit oder Equa fürs Festival?', 'Kittysplit or Equa for a festival?'],
    intro: ['Zeltplatz, Shuttle und ein vergessener Beleg. Wann hilft eine gemeinsame Liste per Link und wann reicht eine Abrechnung im Gruppenchat?', 'Camping, a shuttle and a forgotten receipt. When should you share an editable list and when is a summary in the group chat enough?'],
    alt: ['Drei Freunde beim Open Air vor einer Bühne in der Abendsonne', 'Three friends watching a festival stage at sunset'],
    link: 'festival-kosten', more: 'kittysplit-alternative', source: ['Kittysplit', 'https://www.kittysplit.com/en'],
  },
  {
    slug: 'miete-50-50-oder-60-40', tag: 'tips', image: '/journal/zwei-tassen.webp',
    title: ['Miete als Paar teilen. 50/50 oder 60/40?', 'Couples sharing rent. A 50/50 or 60/40 split?'],
    intro: ['Bei 1.200\u00a0€ Miete und zwei unterschiedlichen Einkommen macht die Aufteilung 120\u00a0€ pro Person aus. So vergleicht ihr beide Varianten.', 'With €1,200 rent and two different incomes, the split changes each person’s share by €120. Compare both options side by side.'],
    alt: ['Zwei Espressotassen und ein Wohnungsschlüssel auf einem gelben Tisch', 'Two espressos and a house key on a yellow table'],
    link: 'kosten-nach-einkommen', more: 'gemeinsame-kosten-paare',
  },
  {
    slug: 'belegscanner', tag: 'updates', image: '/journal/receipt.webp', link: 'pro',
    alt: ['Einkaufsbon mit sieben Posten und einer Summe von 32,80\u00a0€', 'Grocery receipt with seven items totalling €32.80'],
    title: ['So teilst du den Einkauf mit dem Belegscanner', 'How to split a grocery bill with the receipt scanner'],
    intro: ['Mia hat für die WG eingekauft. Wie viel bekommt sie von ihren drei Mitbewohnern zurück? Wir testen den Scanner für Equa Pro mit sieben Posten auf einem Bon.', 'Mia bought supplies for the flat. One photo, seven items and four names. Take a look at how we’re testing the Equa Pro scanner.'],
  },
  {
    slug: 'reisekasse', tag: 'tips', image: '/journal/reisekasse.webp', link: 'reisekasse',
    alt: ['Motorboot in einer türkisblauen Bucht', 'Motorboat in a turquoise bay'],
    title: ['Eine Reisekasse, die auch am letzten Tag stimmt', 'How to keep a travel fund balanced until the last day'],
    intro: ['Das Boot zahlt Mia, den Einkauf Leo. Mit zwei kurzen Fragen vor jeder Ausgabe spart ihr euch das Rätselraten am Flughafen.', 'Mia pays for the boat and Leo buys the groceries. Two questions save everyone a round of guesswork at the airport.'],
  },
  {
    slug: 'wer-hatte-den-wein', tag: 'stories', image: '/journal/wein.webp', link: 'restaurant',
    alt: ['Drei Weingläser und ein Wasser am Golf von Neapel', 'Three glasses of wine and a water by the Bay of Naples'],
    title: ['Vier Freunde, drei Weingläser und eine Rechnung', 'Four friends, three wine glasses and one bill'],
    intro: ['Leo hatte Wasser. Warum sollte er für den Wein mitzahlen? Ein Abend in Neapel und die sechs Euro, um die es wirklich geht.', 'Leo had water. Why pay for the wine? A night in Naples and the six euros that make all the difference.'],
  },
  {
    slug: 'gruppenrechner', tag: 'updates', image: '/journal/gruppenrechner.webp', link: 'rechner',
    alt: ['Drei Hände legen Münzen auf einen Teller', 'Three hands placing coins on a saucer'],
    title: ['So verrechnet Equa eure Auslagen im Browser', 'How Equa balances your expenses in a browser'],
    intro: ['Zwei Leute legen Geld aus, drei teilen die Kosten. Unser Gruppenrechner zeigt euch mit zwei Überweisungen, wie ihr wieder quitt seid.', 'Two people pay upfront and three share the costs. Our group calculator shows how two transfers can settle everything.'],
  },
  {
    slug: 'tassenpfand', tag: 'stories', image: '/journal/tassenpfand.webp', link: 'pfand-rechner',
    alt: ['Blaue Tasse vor der Münchner Frauenkirche', 'Blue mug in front of Munich’s cathedral'],
    title: ['Wer hat die vierte Tasse mitgenommen?', 'Who took the fourth mug home?'],
    intro: ['Ein Abend auf dem Münchner Weihnachtsmarkt. Mia gibt drei Tassen zurück, Nina hat ein neues Lieblingsstück im Küchenschrank.', 'An evening at the Munich Christmas market. Mia returns three mugs and Nina takes home a new favourite.'],
  },
  {
    slug: 'spaeter-anreisen', tag: 'tips', image: '/journal/spaeter.webp', link: 'ferienhaus-kosten',
    alt: ['Gepäck am Eingang zum Ferienhaus', 'Suitcase outside a holiday home'],
    title: ['Später im Ferienhaus? So teilt ihr die Miete', 'Arriving late? Two ways to split a holiday rental'],
    intro: ['Drei Nächte gebucht, aber nur zwei mitgewohnt. Zwei faire Lösungen für dieselbe Reise und warum ihr vorher darüber sprechen solltet.', 'Booked for three nights but only staying for two? Compare two fair splits for the same trip before you book.'],
  },
  {
    slug: 'wg-einkaufszettel', tag: 'tips', image: '/journal/einkauf.webp', link: 'einkauf-teilen',
    alt: ['Einkaufstasche in der WG-Küche', 'Grocery bag in a shared kitchen'],
    title: ['Kaffee für Leo, Spüli für alle', 'Coffee for Leo, dish soap for everyone'],
    intro: ['Auf dem Kassenzettel stehen gemeinsame und private Einkäufe. Ein einfacher Trick spart eurer WG drei Einzelabrechnungen.', 'Personal treats and shared staples on the same receipt? One small trick saves your flat three separate bills.'],
  },
].map(post => ({ published: '2026-12-23', ...post, id: 'blog/' + post.slug, category: 'blog/tag/' + post.tag }))

const sectionTitles = {
  blog: ['Equa Blog – Kosten teilen in der WG und auf Reisen', 'Equa Blog – Split expenses at home and on trips'],
  'blog/tag/vergleiche': ['Splitwise, Tricount und Kittysplit im Vergleich mit Equa', 'Splitwise, Tricount and Kittysplit compared with Equa'],
  'blog/tag/updates': ['Equa Updates – App-Funktionen und neue Rechner', 'Equa updates – App features and new calculators'],
  'blog/tag/tips': ['Kosten fair aufteilen – Tipps für Alltag und Reisen | Equa', 'How to split everyday and travel costs fairly | Equa'],
  'blog/tag/stories': ['Geld unter Freunden – Geschichten aus dem Alltag | Equa', 'Money between friends – Everyday stories | Equa'],
}

export const blogPages = Object.fromEntries([
  ...Object.entries(categories).map(([id, label], index) =>
    [id, [index ? label : ['Blog', 'Blog'], sectionTitles[id], descriptions[index]]]),
  ...posts.map(post => [post.id, [post.title, post.title, post.intro]]),
])
