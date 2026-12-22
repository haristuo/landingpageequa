export const newCalculators = {
  'kosten-nach-einkommen': {
    kind: 'tool',
    title: [
      'Kosten nach Einkommen aufteilen – Rechner für Paare – Equa',
      'Split bills by income – Couples’ expense calculator – Equa',
    ],
    page: [
      ['Nach Einkommen', 'Split by income'],
      ['Zwei Gehälter, |ein Haushalt.', 'Two incomes, |one home.'],
      [
        'Teile Miete und gemeinsame Kosten im Verhältnis zum Nettoeinkommen. Gib die Kosten und eure Einkommen für denselben Zeitraum ein.',
        'Split rent and shared expenses in proportion to take-home pay. Enter the cost and each person’s net income for the same period.',
      ],
    ],
    related: ['paare', 'gemeinsame-kosten-paare', 'kosten-prozentual-teilen'],
    question: [
      'Wie teilen wir Kosten nach Einkommen auf?',
      'How do we split expenses based on income?',
    ],
    answer: [
      'Teile jedes Einkommen durch die Summe aller Einkommen und multipliziere das Ergebnis mit den Kosten. Liv verdient 2.400 €, Ben 1.600 €. Von 4.000 € entfallen 60 % auf Liv und 40 % auf Ben. Bei 1.500 € gemeinsamen Kosten zahlt Liv 900 € und Ben 600 €.',
      'Divide each income by the combined income and multiply by the shared cost. Liv earns €2,400 and Ben earns €1,600. Their shares of €4,000 are 60% and 40%. For €1,500 in bills, Liv pays €900 and Ben pays €600.',
    ],
    followUp: {
      question: [
        'Was passiert bei einem Monat ohne Einkommen?',
        'What if one person has no income this month?',
      ],
      answer: [
        'Gib für diese Person 0 ein. Ihr rechnerischer Anteil ist dann 0 €. Sind alle Einkommen null, fehlt das Verhältnis. Ihr könnt stattdessen eigene Prozentsätze vereinbaren.',
        'Enter 0 for that person. Their calculated share is €0. If everyone enters zero, there is no income ratio to use. You can agree on percentages instead.',
      ],
    },
  },
  'kosten-prozentual-teilen': {
    kind: 'tool',
    title: [
      'Kosten prozentual aufteilen – 60/40 und mehr – Equa',
      'Percentage split calculator for bills and rent – Equa',
    ],
    page: [
      ['Nach Prozenten', 'Split by percentage'],
      ['Wie viel sind |60 Prozent?', 'What does |60% cost?'],
      [
        'Verteile eine Rechnung nach festen Prozentsätzen. Gib für jede Person einen Anteil ein, bis alle zusammen 100 % ergeben.',
        'Divide a bill by custom percentages. Enter a percentage for each person and check that the shares add up to 100%.',
      ],
    ],
    related: ['kosten-nach-anteilen', 'kosten-nach-einkommen', 'paare'],
    question: [
      'Wie rechne ich Prozentanteile in Euro um?',
      'How do I convert each percentage into euros?',
    ],
    answer: [
      'Multipliziere den Betrag mit dem Prozentsatz und teile durch 100. Bei 245 € übernimmt Liv mit 50 % genau 122,50 €. Ben zahlt mit 30 % 73,50 €, Ada mit 20 % die restlichen 49 €.',
      'Multiply the bill by each percentage and divide by 100. On a €245 bill, Liv pays €122.50 at 50%, Ben pays €73.50 at 30% and Ada pays the remaining €49 at 20%.',
    ],
    followUp: {
      question: ['Wie teile ich eine Rechnung 60/40?', 'How do I split a bill 60/40?'],
      answer: [
        'Wähle „Leer starten“, gib die Rechnung ein und trage 60 und 40 ein. Bei 245 € sind das 147 € und 98 €. Für drei exakt gleiche Teile nutze den Anteilsrechner mit 1, 1 und 1.',
        'Choose “Start blank”, enter the bill and type 60 and 40. For €245, that gives €147 and €98. To split exactly into thirds, use the shares calculator with 1, 1 and 1.',
      ],
    },
  },
  'kosten-nach-anteilen': {
    kind: 'tool',
    title: [
      'Kosten nach Anteilen teilen – Verhältnisrechner – Equa',
      'Split costs by ratio – Weighted shares calculator – Equa',
    ],
    page: [
      ['Nach Anteilen', 'Split by shares'],
      ['Ein halber |Anteil.', 'Half a |share.'],
      [
        'Teile Kosten nach frei gewählten Anteilen, etwa zwei vollen und einem halben. Der Rechner wandelt das Verhältnis für jede Person in Euro um.',
        'Split a cost by shares, such as two full portions and a half portion. Enter the weights and see the euro amount for each person.',
      ],
    ],
    related: ['kosten-prozentual-teilen', 'brunch', 'personennaechte'],
    question: [
      'Wie teile ich eine Rechnung im Verhältnis 2 zu 2 zu 1?',
      'How do I split a bill in a 2 to 2 to 1 ratio?',
    ],
    answer: [
      'Addiere die Anteile und teile den Betrag durch diese Summe. Bei 175 € und fünf Anteilen kostet ein Anteil 35 €. Liv und Ben tragen mit je zwei Anteilen jeweils 70 €, Ada mit einem Anteil 35 €.',
      'Add up the weights and divide the bill by that sum. For €175 and five shares, one share costs €35. Liv and Ben each take two shares and pay €70 each. Ada takes one and pays €35.',
    ],
    followUp: {
      question: ['Kann ich auch halbe Anteile eintragen?', 'Can I enter half shares?'],
      answer: [
        'Ja. 1, 1 und 0,5 ergeben dieselbe Aufteilung wie 2, 2 und 1. Mit 0 schließt du eine Person von diesem Betrag aus.',
        'Yes. Weights of 1, 1 and 0.5 give the same split as 2, 2 and 1. Use 0 to leave someone out of this cost.',
      ],
    },
  },
  personennaechte: {
    kind: 'tool',
    title: [
      'Personennächte berechnen und Unterkunft aufteilen – Equa',
      'Guest night calculator – Split rent by nights stayed – Equa',
    ],
    page: [
      ['Personennächte', 'Guest nights'],
      ['Jede Nacht |zählt gleich.', 'Every night |counts equally.'],
      [
        'Teile den Gesamtpreis der Unterkunft durch alle Personennächte. Gib ein, wie viele Nächte jeder Gast bleibt, und berechne den Preis pro Person.',
        'Split the total rental price by total guest nights. Enter the number of nights each person stays to give every guest night the same price.',
      ],
    ],
    related: ['ferienhaus-kosten', 'ferienhaus-aufteilen', 'reisen'],
    question: [
      'Wie berechne ich den Preis pro Personennacht?',
      'How much does one guest night cost?',
    ],
    answer: [
      'Addiere alle Übernachtungen der einzelnen Gäste. Liv und Ben bleiben je zwei Nächte, Ada eine. 360 € geteilt durch fünf Personennächte ergeben 72 € pro Nacht und Gast. Liv und Ben zahlen je 144 €, Ada 72 €.',
      'Add up each guest’s nights. Liv and Ben stay two nights each and Ada stays one. That makes five guest nights. Divide €360 by five to get €72 per guest night. Liv and Ben pay €144 each and Ada pays €72.',
    ],
    followUp: {
      question: [
        'Wann kommt bei einer Aufteilung pro Kalendertag etwas anderes heraus?',
        'When does splitting each calendar night give a different result?',
      ],
      answer: [
        'Wenn die Belegung wechselt. Kosten beide Nächte je 180 €, zahlen Liv und Ben in der ersten Nacht zu zweit je 90 € und in der zweiten zu dritt je 60 €. Dann entfallen 150 €, 150 € und 60 € auf die drei.',
        'When occupancy changes. If each night costs €180, Liv and Ben pay €90 each for the first night and all three pay €60 each for the second. The totals become €150, €150 and €60.',
      ],
    },
  },
  fahrtkostenrechner: {
    kind: 'tool',
    title: [
      'Fahrtkostenrechner – Benzinkosten pro Person – Equa',
      'Fuel cost calculator by distance and consumption – Equa',
    ],
    page: [
      ['Fahrtkosten berechnen', 'Fuel cost calculator'],
      ['Eine Strecke, |ein Auto.', 'One car, |one journey.'],
      [
        'Berechne die Spritkosten aus Kilometern, Verbrauch und Literpreis. Addiere Maut und Parken und teile die Fahrtkosten gleich auf alle Insassen auf.',
        'Estimate fuel costs from kilometres, litres per 100 km and price per litre. Add tolls and parking and split the trip equally among everyone in the car.',
      ],
    ],
    related: ['spritkosten-teilen', 'reisen', 'taxi-teilen'],
    question: [
      'Wie berechne ich die Fahrtkosten pro Person?',
      'How do I calculate the cost per passenger?',
    ],
    answer: [
      'Multipliziere Kilometer mit Litern pro 100 km und teile durch 100. Bei 400 km und 6,5 Litern pro 100 km brauchst du 26 Liter. Bei 1,80 € pro Liter sind das 46,80 €. Mit 13,20 € für Maut und Parken zahlen drei Personen je 20 €.',
      'Multiply kilometres by litres per 100 km and divide by 100. At 6.5 litres per 100 km, a 400 km trip uses 26 litres. At €1.80 per litre, fuel costs €46.80. Add €13.20 in tolls and parking and three people pay €20 each.',
    ],
    followUp: {
      question: ['Zählt der Rückweg mit?', 'Does the estimate include the return journey?'],
      answer: [
        'Nur wenn du die Kilometer mitzählst. Bei 200 km pro Richtung trägst du 400 ein. Wechselt unterwegs die Besetzung, berechne die Etappen einzeln und verteile sie im Spritkostenrechner.',
        'Only if you include the distance. Enter 400 for a 200 km journey each way. If passengers change along the route, calculate each leg separately, then use the fuel splitter to assign passengers.',
      ],
    },
  },
  trinkgeldrechner: {
    kind: 'tool',
    title: [
      'Trinkgeld berechnen und Rechnung gleichmäßig teilen – Equa',
      'Tip calculator – Split the total equally – Equa',
    ],
    page: [
      ['Trinkgeldrechner', 'Tip calculator'],
      ['Mit Trinkgeld |bitte.', 'Tip |included.'],
      [
        'Berechne das Trinkgeld in Euro und teile die Gesamtsumme gleich auf alle Gäste auf. Für einzelne Bestellungen gibt es den Restaurantrechner.',
        'Calculate the tip in euros and divide the whole bill equally among all guests. Use the restaurant calculator for individual orders.',
      ],
    ],
    related: ['restaurant', 'rechnung-im-restaurant', 'brunch'],
    question: [
      'Wie viel zahlt jeder bei 10 % Trinkgeld?',
      'How much does each guest pay with a 10% tip?',
    ],
    answer: [
      'Bei einer Rechnung von 85 € sind 10 % genau 8,50 €. Mit Trinkgeld sind es 93,50 €. Drei Gäste zahlen der Reihe nach 31,17 €, 31,17 € und 31,16 €. Damit geht die Summe auf den Cent auf.',
      'A 10% tip on €85 is €8.50, bringing the bill to €93.50. Three diners pay €31.17, €31.17 and €31.16 in list order. Those amounts add up to the exact total.',
    ],
    followUp: {
      question: [
        'Und wenn das Trinkgeld schon enthalten ist?',
        'What if the bill already includes service?',
      ],
      answer: [
        'Wenn du nichts mehr hinzufügen möchtest, gib 0 % ein. Dann teilt der Rechner nur den eingegebenen Rechnungsbetrag auf.',
        'Enter 0% if you do not want to add anything. The calculator will split just the amount on the bill.',
      ],
    },
  },
  'pfand-rechner': {
    kind: 'tool',
    title: [
      'Pfand aufteilen – Becher und Tassen abrechnen – Equa',
      'Cup deposit calculator – Split returned and kept cups – Equa',
    ],
    page: [
      ['Pfand aufteilen', 'Split deposits'],
      ['Wer behält |die Tasse?', 'Who keeps |the mug?'],
      [
        'Teile Getränke gleich auf und rechne das Pfand nur denen an, die Becher behalten. Sieh, wie viel Pfand für die übrigen Becher zurückkommt.',
        'Split drinks equally and charge deposits only to people keeping cups. See how much the group gets back for the cups it returns.',
      ],
    ],
    related: ['festival-kosten', 'rechner', 'rueckerstattung-aufteilen'],
    question: [
      'Wie teilen wir das Pfand auf dem Weihnachtsmarkt?',
      'How do we split mug deposits at a Christmas market?',
    ],
    answer: [
      'Vier Getränke kosten zusammen 16 € ohne Pfand. Für vier Tassen zu je 3 € zahlt ihr zunächst 28 €. Drei Tassen gehen zurück, dafür bekommt ihr 9 €. Nina behält eine und zahlt 7 €. Für die anderen bleibt es bei je 4 €.',
      'Four drinks cost €16 before deposits. With four €3 mug deposits you pay €28 at the stall. Returning three mugs brings back €9. Nina keeps one and pays €7 in total. The others pay €4 each.',
    ],
    followUp: {
      question: [
        'Wie erfasse ich unterschiedlich teure Getränke?',
        'What if everyone ordered different drinks?',
      ],
      answer: [
        'Rechne hier nur das Pfand ab, indem du für die Getränke 0 eingibst. Trage die einzelnen Getränke und jedes einbehaltene Pfand anschließend als getrennte Posten im Gruppenrechner ein.',
        'Set the drinks bill to 0 here to work out just the deposits. Then enter the individual drinks and each retained deposit as separate expenses in the group calculator.',
      ],
    },
  },
  reisekasse: {
    kind: 'tool',
    title: [
      'Reisekasse abrechnen – Restgeld und Nachzahlungen – Equa',
      'Travel fund calculator – Settle a shared cash pot – Equa',
    ],
    page: [
      ['Reisekasse', 'Travel fund'],
      ['Was bleibt |in der Kasse?', 'What’s left |in the pot?'],
      [
        'Trage alle Einzahlungen und die gemeinsamen Ausgaben ein. Teile die Kosten gleich auf und sieh, wer Geld aus der Reisekasse bekommt oder nachzahlen muss.',
        'Enter each contribution and the total spent from your travel fund. Split costs equally and see who gets money back or needs to pay in.',
      ],
    ],
    related: ['reisekasse-fuehren', 'reisen', 'rechner'],
    question: [
      'Wie verteilen wir den Rest einer gemeinsamen Reisekasse?',
      'How do we divide the balance of a shared travel fund?',
    ],
    answer: [
      'Ziehe von jeder Einzahlung den gleichen Kostenanteil ab. Liv zahlt 100 € ein, Ben 80 € und Ada 60 €. Von den 240 € gebt ihr 225 € aus, also 75 € pro Person. Ada legt 15 € nach. Mit den übrigen 15 € reicht es jetzt für 25 € an Liv und 5 € an Ben.',
      'Subtract each person’s equal share of costs from their contribution. Liv paid in €100, Ben €80 and Ada €60. Spending €225 of the €240 means €75 each. Ada adds €15. Together with the €15 left in the pot, that covers €25 back to Liv and €5 to Ben.',
    ],
    followUp: {
      question: [
        'Was mache ich mit einer privat bezahlten Rechnung?',
        'What if someone paid a bill out of pocket?',
      ],
      answer: [
        'Wenn alle beteiligt waren, addiere den Beleg zu den Gesamtausgaben und zum Beitrag der zahlenden Person. War nur ein Teil der Gruppe dabei, rechne diesen Beleg getrennt ab.',
        'If everyone shared it, add the receipt to both total spending and the payer’s contribution. If only some people took part, settle that receipt separately.',
      ],
    },
  },
}
