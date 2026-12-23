export const categories = {
  blog: ['Alle Artikel', 'All articles'],
  'blog/tag/updates': ['Updates', 'Updates'],
  'blog/tag/tips': ['Tipps', 'Tips'],
  'blog/tag/stories': ['Stories', 'Stories'],
}

const descriptions = [
  ['Geschichten aus der WG, Tipps für die Reisekasse und Neuigkeiten aus der Entwicklung von Equa.', 'Notes from shared flats, tips for your travel fund and news from the team building Equa.'],
  ['Ein Blick in die App und die kostenlosen Rechner, die du heute schon ausprobieren kannst.', 'Take a look inside the app and explore the free calculators you can try today.'],
  ['Praktische Rechenbeispiele für gemeinsame Reisen, geteilte Rechnungen und den Alltag in der WG.', 'Practical examples for shared trips, restaurant bills and life with flatmates.'],
  ['Vom Abendessen in Neapel bis zum Tassenpfand in München. Kleine Geschichten über Geld unter Freunden.', 'From dinner in Naples to a mug deposit in Munich. Short stories about money between friends.'],
]

export const posts = [
  {
    slug: 'belegscanner', tag: 'updates', image: '/journal/receipt.webp', link: 'pro',
    title: ['So teilst du den Einkauf mit dem Belegscanner', 'How to split a grocery bill with the receipt scanner'],
    intro: ['Mia hat für die WG eingekauft. Wie viel bekommt sie von ihren drei Mitbewohnern zurück? Wir testen den Scanner für Equa Pro mit sieben Posten auf einem Bon.', 'Mia bought supplies for the flat. One photo, seven items and four names. Take a look at how we’re testing the Equa Pro scanner.'],
  },
  {
    slug: 'reisekasse', tag: 'tips', image: '/journal/reisekasse.webp', link: 'reisekasse',
    title: ['Eine Reisekasse, die auch am letzten Tag stimmt', 'How to keep a travel fund balanced until the last day'],
    intro: ['Das Boot zahlt Mia, den Einkauf Leo. Mit zwei kurzen Fragen vor jeder Ausgabe spart ihr euch das Rätselraten am Flughafen.', 'Mia pays for the boat and Leo buys the groceries. Two questions save everyone a round of guesswork at the airport.'],
  },
  {
    slug: 'wer-hatte-den-wein', tag: 'stories', image: '/journal/wein.webp', link: 'restaurant',
    title: ['Vier Freunde, drei Weingläser und eine Rechnung', 'Four friends, three wine glasses and one bill'],
    intro: ['Leo hatte Wasser. Warum sollte er für den Wein mitzahlen? Ein Abend in Neapel und die sechs Euro, um die es wirklich geht.', 'Leo had water. Why pay for the wine? A night in Naples and the six euros that make all the difference.'],
  },
  {
    slug: 'gruppenrechner', tag: 'updates', image: '/journal/gruppenrechner.webp', link: 'rechner',
    title: ['So verrechnet Equa eure Auslagen im Browser', 'How Equa balances your expenses in a browser'],
    intro: ['Zwei Leute legen Geld aus, drei teilen die Kosten. Unser Gruppenrechner zeigt euch mit zwei Überweisungen, wie ihr wieder quitt seid.', 'Two people pay upfront and three share the costs. Our group calculator shows how two transfers can settle everything.'],
  },
  {
    slug: 'tassenpfand', tag: 'stories', image: '/journal/tassenpfand.webp', link: 'pfand-rechner',
    title: ['Wer hat die vierte Tasse mitgenommen?', 'Who took the fourth mug home?'],
    intro: ['Ein Abend auf dem Münchner Weihnachtsmarkt. Mia gibt drei Tassen zurück, Nina hat ein neues Lieblingsstück im Küchenschrank.', 'An evening at the Munich Christmas market. Mia returns three mugs and Nina takes home a new favourite.'],
  },
  {
    slug: 'spaeter-anreisen', tag: 'tips', image: '/journal/spaeter.webp', link: 'ferienhaus-kosten',
    title: ['Später im Ferienhaus? So teilt ihr die Miete', 'Arriving late? Two ways to split a holiday rental'],
    intro: ['Drei Nächte gebucht, aber nur zwei mitgewohnt. Zwei faire Lösungen für dieselbe Reise und warum ihr vorher darüber sprechen solltet.', 'Booked for three nights but only staying for two? Compare two fair splits for the same trip before you book.'],
  },
  {
    slug: 'wg-einkaufszettel', tag: 'tips', image: '/journal/einkauf.webp', link: 'einkauf-teilen',
    title: ['Kaffee für Leo, Spüli für alle', 'Coffee for Leo, dish soap for everyone'],
    intro: ['Auf dem Kassenzettel stehen gemeinsame und private Einkäufe. Ein einfacher Trick spart eurer WG drei Einzelabrechnungen.', 'Personal treats and shared staples on the same receipt? One small trick saves your flat three separate bills.'],
  },
].map(post => ({ ...post, id: 'blog/' + post.slug, category: 'blog/tag/' + post.tag }))

export const blogPages = Object.fromEntries([
  ...Object.entries(categories).map(([id, label], index) => {
    const title = label.map(name => index ? 'Equa Blog · ' + name : 'Equa Blog')
    return [id, [index ? label : ['Blog', 'Blog'], title, descriptions[index]]]
  }),
  ...posts.map(post => [post.id, [post.title, post.title, post.intro]]),
])
