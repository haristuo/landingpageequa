export const stories = [
  {
    id: '01-wg',
    sign: 'berlin',
    calculator: ['einkauf-teilen', 'WG-Einkauf aufteilen', 'Split a grocery bill'],
    city: ['Berlin', 'Berlin'],
    season: ['Herbst', 'Autumn'],
    time: '18:10',
    film: ['Wer kauft für alle ein?', 'Who’s shopping for everyone?'],
    greeting: ['Bis gleich!', 'See you at home!'],
    chat: {
      title: [
        ['Wer trinkt', 'den Kaffee?'],
        ['Who drinks', 'the coffee?'],
      ],
      intro: [
        'Der Kaffee kostet 6 € extra. Teilt ihr euch die Packung oder gehört sie Leo allein?',
        'The coffee costs an extra €6. Are you sharing the bag or is it all Leo’s?',
      ],
      messages: [
        ['Mia', 'Der Haferdrink ist meiner.', 'The oat milk is mine.'],
        ['Nina', 'Und das Eis ist für mich.', 'The ice cream is for me.'],
        ['Leo', 'Wer trinkt Kaffee mit mir?', 'Who’s having coffee with me?'],
      ],
      replies: [
        ['Nur du, Leo', 'Just you, Leo'],
        ['Ich auch!', 'Me too!'],
      ],
      answers: [
        ['Leo zahlt die 6 € allein.', 'Leo pays the full €6.'],
        ['Du und Leo zahlt je 3 €.', 'You and Leo pay €3 each.'],
      ],
    },
  },
  {
    id: '02-trattoria',
    sign: 'napoli',
    calculator: ['restaurant', 'Restaurantrechnung teilen', 'Split a restaurant bill'],
    city: ['Neapel', 'Naples'],
    season: ['Sommer', 'Summer'],
    time: '20:30',
    film: ['Wer hatte den Wein?', 'Who had the wine?'],
    greeting: ['A presto!', 'A presto!'],
    chat: {
      title: [
        ['Wer hatte', 'den Wein?'],
        ['Who had', 'the wine?'],
      ],
      intro: [
        'Die Gerichte sind schon aufgeteilt. Jetzt fehlen noch 18 € für den Wein. Wer hat mitgetrunken?',
        'The food is sorted. There’s still €18 for the wine. Who had a glass?',
      ],
      messages: [
        ['Nina', 'Der Wein war extra. 18 €.', 'Wine was €18 extra.'],
        ['Mia', 'Ein Glas war meins 🙋🏻‍♀️', 'One glass was mine 🙋🏻‍♀️'],
        ['Leo', 'Ich hatte nur Wasser!', 'Just water for me!'],
      ],
      replies: [
        ['Mia und ich', 'Mia and me'],
        ['Wir beide und Nina', 'Us two and Nina'],
      ],
      answers: [
        ['Je 9 € für dich und Mia.', '€9 each for you and Mia.'],
        ['Je 6 € für dich, Mia und Nina.', '€6 each for you, Mia and Nina.'],
      ],
    },
  },
  {
    id: '03-muenchen',
    sign: 'muenchen',
    calculator: ['rechner', 'Gruppenausgaben teilen', 'Split group expenses'],
    city: ['München', 'Munich'],
    season: ['Winter', 'Winter'],
    time: '17:45',
    film: ['Wer behält die Tasse?', 'Who keeps the mug?'],
    greeting: ['Servus!', 'Servus!'],
    chat: {
      title: [
        ['Wem gehört', 'die Tasse?'],
        ['Who keeps', 'the mug?'],
      ],
      intro: [
        'Mia hat 12 € Pfand für vier Tassen ausgelegt. Drei hat sie zurückgegeben. Was passiert mit der letzten?',
        'Mia paid €12 in deposits for four mugs. She’s returned three. What about the last one?',
      ],
      messages: [
        ['Mia', 'Hab 9 € zurück.', 'Got €9 back.'],
        ['Leo', 'Wo ist die letzte Tasse?', 'Where’s the last mug?'],
        ['Nina', 'Bei mir. Die ist so schön!', 'I have it. It’s so pretty!'],
      ],
      replies: [
        ['Nina behält sie', 'Nina keeps it'],
        ['Auch zurück', 'Return it too'],
      ],
      answers: [
        [
          'Nina zahlt 7 € mit Tasse. Für alle anderen bleibt es bei je 4 €.',
          'Nina pays €7 including the mug. Everyone else pays €4.',
        ],
        [
          'Mia bekommt die letzten 3 € zurück. Alle zahlen je 4 €.',
          'Mia gets the last €3 back. Everyone pays €4.',
        ],
      ],
    },
  },
  {
    id: '04-koh-tao',
    sign: 'koh-tao',
    calculator: ['reisen', 'Reisekosten aufteilen', 'Split trip expenses'],
    city: ['Koh Tao', 'Koh Tao'],
    season: ['Frühling', 'Spring'],
    time: '09:15',
    film: ['Wer ist an Bord?', 'Who’s on board?'],
    greeting: ['Bis bald!', 'See you soon!'],
    chat: {
      title: [
        ['Wer kommt', 'mit an Bord?'],
        ['Who’s coming', 'on board?'],
      ],
      intro: [
        'Das Boot kostet 60 €, egal wie viele mitfahren. Was zahlt jeder, wenn Leo doch noch an Bord springt?',
        'The boat is €60 no matter how many join. What if Leo decides to jump on board after all?',
      ],
      messages: [
        ['Mia', 'Das Boot ist da!', 'The boat’s here!'],
        ['Nina', 'Ich habe die Schnorchel.', 'I’ve got the snorkels.'],
        ['Leo', 'Ist noch ein Platz frei?', 'Any room for one more?'],
      ],
      replies: [
        ['Wir bleiben zu dritt', 'Just us three'],
        ['Komm mit!', 'Join us!'],
      ],
      answers: [
        [
          'Ihr drei zahlt je 20 €. Leo zahlt nichts.',
          'The three of you pay €20 each. Leo pays nothing.',
        ],
        ['Jetzt seid ihr vier und zahlt je 15 €.', 'With four on board, it’s €15 each.'],
      ],
    },
  },
]
export const calendar = [3, 1, 0, 2]

export function openingStory(place, month) {
  const match = stories.findIndex(({ sign }) => sign === place)
  if (match >= 0) return match
  return calendar[Math.floor(((month + 9) % 12) / 3)]
}
