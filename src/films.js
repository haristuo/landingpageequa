import { stories } from './seasons.js'

const episodes = {
  berlin: {
    title: ['WG-Einkauf teilen – Kurzfilm aus Berlin | Equa', 'Splitting groceries with flatmates – Berlin short film | Equa'],
    accent: ['für alle ein?', 'for everyone?'],
    description: [
      'Ben hat 54 € für die WG ausgelegt. Der Kaffee ist für Leo, das Eis für Nina. Im Berliner Kurzfilm siehst du, wie Ben auf 44 € Rückzahlung kommt.',
      'Ben spent €54 on groceries for the flat. Only Leo wanted coffee and the ice cream was for Nina. Watch how Ben gets €44 back in this Berlin short film.',
    ],
    question: ['Wie teilt ihr einen WG-Einkauf mit privaten Extras?', 'How do you split groceries when some items are personal?'],
    answer: [
      'Teilt nur die gemeinsamen Einkäufe durch vier. Von den 40 € zahlt jeder 10 €. Mia zahlt 3 € mehr für den Haferdrink, Leo 6 € für den Kaffee und Nina 5 € für das Eis.',
      'Split the €40 of shared groceries four ways. That’s €10 each. Mia adds €3 for oat milk, Leo adds €6 for coffee and Nina adds €5 for ice cream.',
    ],
    result: [
      'Mia gibt Ben 13 €, Leo 16 € und Nina 15 €. Ben bekommt 44 € zurück und trägt selbst 10 €.',
      'Mia pays Ben €13, Leo pays him €16 and Nina pays him €15. Ben gets €44 back and covers his own €10.',
    ],
    tip: [
      'Der Film zeigt eine Vorschau des geplanten Bonscanners. Im Webrechner trägst du die Posten von Hand ein. Das Geld überweist ihr selbst.',
      'The film previews planned receipt scanning. In the web calculator you enter the items by hand and arrange payments yourselves.',
    ],
  },
  napoli: {
    title: ['Die Weinrechnung teilen – Kurzfilm aus Neapel | Equa', 'Splitting the wine bill – Naples short film | Equa'],
    accent: ['den Wein?', 'the wine?'],
    description: [
      'Vier Freunde, eine Rechnung über 80 € und Leo hatte nur Wasser. Der Kurzfilm aus Neapel zeigt, wie ihr den Wein für 18 € zu dritt aufteilt.',
      'Four friends, an €80 dinner bill and Leo only drank water. Watch three friends split the €18 bottle of wine in a Naples trattoria.',
    ],
    question: ['Wer zahlt den Wein, wenn einer nur Wasser hatte?', 'How do you split the wine when one friend only had water?'],
    answer: [
      'Teilt die 18 € für den Wein nur unter denen auf, die ihn getrunken haben. Mia, Ben und Nina zahlen je 6 € zusätzlich zu ihrem Essen. Für Leo bleiben Pizza und Wasser bei 15 €.',
      'Split the €18 bottle between the three people who drank it. Mia, Ben and Nina each add €6 to their food bill. Leo pays €15 for his pizza and water.',
    ],
    result: [
      'Mia zahlt 20 €, Ben 22 €, Nina 23 € und Leo 15 €. Zusammen sind das genau 80 €.',
      'Mia pays €20, Ben €22, Nina €23 and Leo €15. That adds up to exactly €80.',
    ],
    tip: [
      'Der Film zeigt den geplanten Bonscanner. Im Webrechner gibst du den Wein als eigenen Posten ein und wählst dafür Mia, Ben und Nina aus.',
      'The film previews planned receipt scanning. In the web calculator, add the wine as a separate item and select Mia, Ben and Nina.',
    ],
  },
  muenchen: {
    title: ['Tassenpfand aufteilen – Kurzfilm aus München | Equa', 'Splitting mug deposits – Munich short film | Equa'],
    accent: ['die Tasse?', 'the mug?'],
    description: [
      'Vier Punsch, drei Tassen zurück und eine bleibt bei Nina. Der Kurzfilm vom Münchner Christkindlmarkt zeigt, wer die 3 € Pfand übernimmt.',
      'Four drinks, three mugs returned and one souvenir for Nina. Watch who covers the last €3 deposit at the Munich Christmas market.',
    ],
    question: ['Wer zahlt das Pfand, wenn jemand die Tasse behält?', 'Who pays the deposit when someone keeps a mug?'],
    answer: [
      'Nina behält die Tasse und übernimmt dafür 3 €. Mia hat 12 € Pfand ausgelegt und für drei Tassen 9 € zurückbekommen. Die 16 € für den Punsch teilen alle vier gleich.',
      'Nina keeps the mug, so she covers its €3 deposit. Mia paid €12 in deposits and got €9 back for three mugs. The four friends split the €16 for drinks equally.',
    ],
    result: [
      'Nina zahlt 7 €, alle anderen je 4 €. Nach der Rückgabe kostet der Abend zusammen 19 €.',
      'Nina pays €7 and everyone else pays €4 each. After the refund, the evening costs €19 in total.',
    ],
    tip: [
      'Gibt Nina ihre Tasse doch noch zurück, bekommt sie die 3 € wieder. Dann bleiben für jeden nur 4 € für den Punsch.',
      'If Nina returns her mug later, she gets €3 back. Everyone ends up paying just €4 for their drink.',
    ],
  },
  'koh-tao': {
    title: ['Bootskosten aufteilen – Kurzfilm aus Koh Tao | Equa', 'Splitting boat hire – Koh Tao short film | Equa'],
    accent: ['an Bord?', 'on board?'],
    description: [
      'Das Boot auf Koh Tao kostet 60 €. Leo bleibt am Strand. Schau im Kurzfilm, wie Ben die Kosten nur auf die drei an Bord verteilt.',
      'The boat on Koh Tao costs €60. Leo stays on the beach. Watch how Ben divides the cost between the three friends who went on the trip.',
    ],
    question: ['Wie teilt ihr einen Ausflug, wenn einer aussetzt?', 'How do you split a trip when one friend sits it out?'],
    answer: [
      'Teilt die Bootskosten nur durch die Zahl der Mitfahrenden. Ben hat 60 € für sich, Mia und Nina bezahlt. Das sind 20 € pro Person. Leo bleibt am Strand und zahlt fürs Boot nichts.',
      'Divide the boat hire by the number of people on board. Ben paid €60 for himself, Mia and Nina, so it’s €20 each. Leo stayed on the beach and owes nothing for the boat.',
    ],
    result: [
      'Mia und Nina geben Ben je 20 € zurück. Wäre Leo mitgefahren, hätte jeder 15 € bezahlt.',
      'Mia and Nina each pay Ben back €20. If Leo had joined them, each person would have paid €15.',
    ],
    tip: [
      'Lass Leo in der Reisegruppe und nimm ihn nur beim Boot aus der Auswahl. Beim nächsten gemeinsamen Essen kann er wieder dabei sein.',
      'Keep Leo in the group and deselect him just for the boat. You can include him again at dinner.',
    ],
  },
}

export const films = Object.fromEntries(stories.map((story, i) => {
  const slug = 'film-' + (story.sign === 'napoli' ? 'neapel' : story.sign)
  const copy = episodes[story.sign]
  const number = String(i + 1).padStart(2, '0')
  const base = '/filme/' + story.id
  const label = story.city.map((city, l) => city + ' · ' + story.film[l])
  return [slug, { ...copy, story, slug, number, base, label }]
}))
