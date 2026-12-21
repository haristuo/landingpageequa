// The people are ordered as in each example. Each expense carries a payer and
// optionally a subset of participants. Omit the subset for the whole group.
function guide(label, heading, description, question, answer, people, rows, related) {
  return {
    page: [label, heading, description],
    question,
    answer,
    people: people.split(' '),
    items: rows.map(([de, en, amount, payer, members]) => ({
      title: [de, en],
      amount: String(amount),
      payer,
      members: members ?? people.split(' ').map((_, i) => i),
    })),
    related,
  }
}

export const guides = {
  'spritkosten-teilen': guide(
    ['Spritkosten teilen', 'Split fuel costs'],
    ['Ein Auto, |zwei Etappen.', 'One car, |two legs.'],
    [
      'Teile Spritkosten, Maut und Parkgebühren auf die Mitfahrer jeder Etappe auf. Auch wenn jemand später zusteigt.',
      'Share fuel, tolls and parking with the passengers on each leg, including late arrivals.',
    ],
    ['Wie rechnet ihr einen Zustieg ab?', 'What if a passenger joins halfway?'],
    [
      'Von München bis Innsbruck teilen sich Liv und Ben die 36 € Sprit. Erst dort steigt Ada zu. Für die Weiterfahrt zahlt sie ein Drittel von 48 € plus 4 € Maut. Bei nur einem Tankbeleg könnt ihr die Summe vorher nach Streckenkilometern auf die Etappen verteilen.',
      'Liv and Ben share €36 of fuel up to Innsbruck. Ada gets in there and pays a third of the next €48 plus €4 in tolls. If you have one fuel receipt, divide it between legs by distance first.',
    ],
    'Liv Ben Ada',
    [
      ['Bis Innsbruck', 'To Innsbruck', 36, 0, [0, 1]],
      ['Bis zum See', 'To the lake', 48, 1],
      ['Maut', 'Tolls', 12, 2],
    ],
    ['taxi-teilen', 'reisen', 'ferienhaus-kosten'],
  ),
  'ferienhaus-kosten': guide(
    ['Ferienhaus aufteilen', 'Holiday rental'],
    ['Nicht alle bleiben |gleich lang.', 'Different stays, |one house.'],
    [
      'Teilt die Kosten eurer Ferienwohnung nach Übernachtungen auf und verteilt die Endreinigung separat.',
      'Split a holiday home by nights stayed and share cleaning separately.',
    ],
    ['Wer zahlt für die erste Nacht?', 'Who pays for the first night?'],
    [
      'Die Wohnung kostet 180 € pro Nacht. Am Freitag sind nur Liv und Ben da, am Samstag kommt Ada dazu. Pro Nacht teilt ihr den Preis durch die anwesenden Gäste. Die Reinigung kostet alle drei je 15 €. Damit zahlt Ada 75 € und die anderen je 165 €.',
      'The flat costs €180 a night. Only Liv and Ben stay on Friday. Ada joins on Saturday. Divide each night by the guests present, then add €15 per person for cleaning. Ada pays €75 and the other two pay €165 each.',
    ],
    'Liv Ben Ada',
    [
      ['Freitagnacht', 'Friday night', 180, 0, [0, 1]],
      ['Samstagnacht', 'Saturday night', 180, 0],
      ['Endreinigung', 'Cleaning', 45, 1],
    ],
    ['reisen', 'spritkosten-teilen', 'einkauf-teilen'],
  ),
  'festival-kosten': guide(
    ['Festivalkosten', 'Festival costs'],
    ['Ein Camp, |viele Belege.', 'One camp, |many receipts.'],
    [
      'Rechne Campingplatz, Proviant und Shuttle für euer Festival ab. Nur die Mitfahrenden teilen sich den Transfer.',
      'Settle campsite fees, supplies and the festival shuttle. Only riders pay for the transfer.',
    ],
    ['Wie behandelt ihr das Müllpfand?', 'What about refundable deposits?'],
    [
      'Vom Campingpreis von 116 € sind 20 € erstattetes Pfand schon abgezogen. Trage dafür 96 € ein. Zusammen mit 56 € für Proviant sind das je 38 €. Der Shuttle kostet die beiden Mitfahrenden weitere 9 € pro Person.',
      'The €116 campsite charge included a €20 deposit that was returned. Enter €96. With €56 in food, each camper pays €38. The two shuttle passengers each add €9.',
    ],
    'Ben Ida Leo Noa',
    [
      ['Camp nach Pfand', 'Camp after refund', 96, 0],
      ['Proviant', 'Supplies', 56, 1],
      ['Shuttle', 'Shuttle', 18, 3, [1, 3]],
    ],
    ['camping-kosten', 'taxi-teilen', 'grillabend'],
  ),
  'skiurlaub-kosten': guide(
    ['Skiurlaub abrechnen', 'Ski trip'],
    ['Hütte für alle. |Skipass für drei.', 'One chalet. |Three ski passes.'],
    [
      'Verteile Hütte, Skipässe und Leihski getrennt. Wer wandert oder eigene Ski mitbringt, spart sich die Leihgebühr.',
      'Split the chalet, ski passes and rentals separately. Hikers and guests with their own skis skip the rental fee.',
    ],
    ['Wer braucht welche Ausrüstung?', 'Who needs to rent gear?'],
    [
      'Die Hütte kostet 90 € pro Kopf. Max wandert und zahlt nur diesen Anteil. Kim hat eigene Ski und zahlt mit Pass 151 €. Für Liv und Jan kommen je 29 € Leihgebühr dazu. Unterschiedliche Passpreise erfasst ihr einzeln.',
      'The chalet is €90 per guest. Max goes hiking and only pays for the chalet. Kim owns skis and pays €151 including a pass. Liv and Jan each add €29 for rentals. Enter different pass prices as separate items.',
    ],
    'Liv Jan Kim Max',
    [
      ['Hütte', 'Chalet', 360, 0],
      ['3 Skipässe', '3 ski passes', 183, 2, [0, 1, 2]],
      ['2 Paar Leihski', '2 ski rentals', 58, 1, [0, 1]],
    ],
    ['ferienhaus-kosten', 'spritkosten-teilen', 'restaurant'],
  ),
  'camping-kosten': guide(
    ['Campingkosten', 'Camping costs'],
    ['Zwei Zelte, |ein Platz.', 'Two tents, |one campsite.'],
    [
      'Rechne Stellplatz, Gebühren pro Gast und Strom getrennt ab. Teile Extras nur mit dem Zelt, das sie nutzt.',
      'Split pitch fees, visitor charges and electricity. Assign extras to the tent that used them.',
    ],
    ['Wie verteilt ihr die Zeltpauschale?', 'How do tent fees work?'],
    [
      'Auf der Rechnung stehen zwei Zelte für je 24 €. Liv und Pia teilen ihr Zelt, Noa schläft allein. Die Platzgebühr für drei liegt bei 27 €. Mit 8 € Strom für das erste Zelt sind das je 25 € für Liv und Pia und 33 € für Noa.',
      'Both tents cost €24 each. Liv and Pia share a tent, Noa sleeps alone. The visitor fee for all three is €27. With €8 for electricity in the first tent, Liv and Pia pay €25 each and Noa pays €33.',
    ],
    'Liv Pia Noa',
    [
      ['Zelt 1', 'Tent 1', 24, 0, [0, 1]],
      ['Zelt 2', 'Tent 2', 24, 2, [2]],
      ['Platzgebühr', 'Guest fee', 27, 2],
      ['Strom', 'Power', 8, 1, [0, 1]],
    ],
    ['festival-kosten', 'grillabend', 'reisen'],
  ),
  'taxi-teilen': guide(
    ['Taxikosten teilen', 'Taxi fare'],
    ['Drei Stopps. |Ein Taxi.', 'Three stops. |One taxi.'],
    [
      'Berechne den Anteil an einer Taxifahrt für mehrere Ausstiege. Nutze den Stand des Taxameters an jedem Stopp.',
      'Divide a taxi fare across multiple drop-offs using meter readings at each stop.',
    ],
    ['Was tragt ihr pro Abschnitt ein?', 'What goes into each leg?'],
    [
      'Beim ersten Ausstieg zeigt das Taxameter 18 €, beim zweiten 30 € und am Ziel 39 €. Trage nur die Differenzen ein. Ben zahlt 6 € bis zum ersten Stopp, Liv insgesamt 12 € und Ada für die längste Strecke 21 €.',
      'The meter reads €18 at the first stop, €30 at the second and €39 at the end. Enter only the differences. Ben pays €6 up to the first stop, Liv pays €12 in total and Ada pays €21 for the longest ride.',
    ],
    'Ben Liv Ada',
    [
      ['Bis zu Ben', 'To Ben', 18, 2],
      ['Weiter zu Liv', 'On to Liv', 12, 2, [1, 2]],
      ['Letzter Abschnitt', 'Last leg', 9, 2, [2]],
    ],
    ['spritkosten-teilen', 'restaurant', 'festival-kosten'],
  ),
  'geschenk-aufteilen': guide(
    ['Geschenkkosten', 'Group gift'],
    ['Alle legen |zusammen.', 'One gift |from everyone.'],
    [
      'Sammle die Kosten für ein Gruppengeschenk, eine Karte und den Versand. Sieh, wem noch Geld fehlt.',
      'Combine a group gift, a card and postage to see who needs paying back.',
    ],
    ['Wer kommt in die Gruppe?', 'Who belongs in the group?'],
    [
      'Nimm nur die vier Schenkenden auf. Kim zahlt 78 € für den Gutschein, Lin besorgt die Karte für 4 € und Ada zahlt 6 € Versand. Insgesamt gibt jeder 22 €. Weil Kim 78 € vorgestreckt hat, bekommt Kim noch 56 € zurück.',
      'Include only the four contributors. Kim covers the €78 voucher, Lin buys a €4 card and Ada pays €6 postage. Each contributes €22. Having advanced €78, Kim gets €56 back.',
    ],
    'Kim Lin Ada Leo',
    [
      ['Gutschein', 'Voucher', 78, 0],
      ['Karte', 'Card', 4, 1],
      ['Versand', 'Postage', 6, 2],
    ],
    ['geburtstag', 'grillabend', 'rechner'],
  ),
  geburtstag: guide(
    ['Geburtstag abrechnen', 'Birthday dinner'],
    ['Heute laden |wir dich ein.', 'Tonight is |on us.'],
    [
      'Teile das Essen des Geburtstagskinds auf die Gäste auf. Getränke lassen sich unabhängig davon einzeln abrechnen.',
      'Treat the birthday guest to dinner. Split the food among friends and assign drinks separately.',
    ],
    ['Wie bleibt das Geburtstagskind eingeladen?', 'How do you treat the guest of honour?'],
    [
      'Ada hat die ganze Rechnung bezahlt und wird eingeladen. Lass Ada als zahlende Person stehen und nimm sie unter „Für“ aus allen Posten heraus. Das Essen kostet die drei anderen je 32 €. Die beiden Cocktails übernehmen Liv und Ben zusätzlich.',
      'Ada paid the whole bill, but dinner is on her friends. Keep Ada as payer and deselect her under “For” on every item. The other three each pay €32 for food. Liv and Ben cover the cocktails too.',
    ],
    'Ada Liv Ben Max',
    [
      ['Essen zu viert', 'Dinner for four', 96, 0, [1, 2, 3]],
      ['Cocktails', 'Cocktails', 22, 0, [1, 2]],
    ],
    ['geschenk-aufteilen', 'restaurant', 'taxi-teilen'],
  ),
  grillabend: guide(
    ['Grillabend', 'Barbecue'],
    ['Ein Grill, |zwei Menüs.', 'One grill, |two menus.'],
    [
      'Teile Kohle, Salate und Getränke mit allen. Ordne Grillkäse oder Fleisch nur denen zu, die davon gegessen haben.',
      'Share charcoal, salads and drinks with everyone. Split cheese or meat only between those who ate it.',
    ],
    ['Was gehört auf einen gemeinsamen Posten?', 'What goes in the shared pot?'],
    [
      'Kohle, Brot und Salate kosten zusammen 28 €, also 7 € pro Person. Für zwei kommen je 5 € Grillkäse dazu, für die anderen je 9 € Fleisch. Bei einem gemischten Kassenbon fasst ihr Artikel mit denselben Beteiligten zusammen.',
      'Charcoal, bread and salads cost €28, or €7 each. Two people add €5 each for cheese and the others add €9 each for meat. Group items from a mixed receipt by who shared them.',
    ],
    'Liv Noa Ben Pia',
    [
      ['Für alle', 'Shared supplies', 28, 1],
      ['Grillkäse', 'Grilling cheese', 10, 0, [0, 2]],
      ['Fleisch', 'Meat', 18, 3, [1, 3]],
    ],
    ['einkauf-teilen', 'geburtstag', 'festival-kosten'],
  ),
  'einkauf-teilen': guide(
    ['Einkauf aufteilen', 'Groceries'],
    ['Ein Bon, |drei Körbe.', 'One receipt, |three baskets.'],
    [
      'Zieh private Artikel vom WG-Einkauf ab und verteile gemeinsame Lebensmittel auf die richtigen Personen.',
      'Separate personal purchases from shared groceries and work out each flatmate’s share.',
    ],
    ['Wie vermeidet ihr doppelte Beträge?', 'How do you avoid counting an item twice?'],
    [
      'Auf dem 54-€-Bon stehen 9 € für Bens Shampoo und 12 € für Kaffee für Liv und Ada. Die restlichen 33 € teilen alle. Prüfe, dass die Posten zusammen dem Kassenbon entsprechen. Ben zahlt 20 €, Liv und Ada je 17 €.',
      'A €54 receipt includes €9 for Ben’s shampoo and €12 for coffee for Liv and Ada. Everyone shares the remaining €33. Check the entries add up to the receipt. Ben pays €20, Liv and Ada €17 each.',
    ],
    'Liv Ben Ada',
    [
      ['Haushalt', 'Household', 33, 0],
      ['Shampoo', 'Shampoo', 9, 0, [1]],
      ['Kaffee', 'Coffee', 12, 0, [0, 2]],
    ],
    ['wg', 'grillabend', 'umzugskosten'],
  ),
  umzugskosten: guide(
    ['Umzugskosten', 'Moving costs'],
    ['Eine Fahrt, |zwei Wohnungen.', 'One van, |two homes.'],
    [
      'Verteile Transporter und Benzin gemeinsam. Umzugskartons und zusätzliche Fahrten lassen sich getrennt zuordnen.',
      'Share van hire and fuel, then allocate boxes and extra trips separately.',
    ],
    ['Was passiert mit der Kaution?', 'What about the deposit?'],
    [
      'Wenn die Kaution vollständig zurückkommt, bleibt sie aus der Rechnung. Liv und Tom teilen den Transporter für 85 € und 27 € Benzin. Die 16 € für Kartons betreffen nur Tom. Sein Anteil beträgt 72 €, davon hat er 43 € selbst bezahlt.',
      'Leave out a fully refunded deposit. Liv and Tom share the €85 van and €27 fuel. Tom alone needs €16 of boxes. His share is €72, of which he already paid €43.',
    ],
    'Liv Tom',
    [
      ['Transporter', 'Van hire', 85, 0],
      ['Benzin', 'Fuel', 27, 1],
      ['Kartons', 'Boxes', 16, 1, [1]],
    ],
    ['miete', 'wg', 'spritkosten-teilen'],
  ),
  'sportplatz-kosten': guide(
    ['Platzmiete teilen', 'Court fees'],
    ['Doppel mit |Wechsel.', 'Doubles |with a sub.'],
    [
      'Verteile die Platzmiete beim Tennis oder Padel nach Spielzeiten. Leihschläger zahlen nur die Spieler, die einen brauchen.',
      'Split tennis or padel fees by time played and charge racket rentals to the players who needed them.',
    ],
    ['Wie rechnet ihr einen Wechsel ab?', 'What if a player swaps out?'],
    [
      'Der Platz kostet 32 € je Stunde. Nach der ersten Stunde übernimmt Ada für Ben. Die drei durchgängigen Spieler zahlen je 16 €, Ben und Ada je 8 €. Ada leiht noch einen Schläger für 4 € und kommt so auf 12 €.',
      'The court costs €32 per hour. Ada replaces Ben after the first hour. The three regulars pay €16 each, Ben and Ada €8 each. Ada rents a €4 racket for a total of €12.',
    ],
    'Liv Ida Jan Ben Ada',
    [
      ['1. Stunde', 'First hour', 32, 0, [0, 1, 2, 3]],
      ['2. Stunde', 'Second hour', 32, 0, [0, 1, 2, 4]],
      ['Schläger', 'Racket', 4, 1, [4]],
    ],
    ['rechner', 'taxi-teilen', 'restaurant'],
  ),
  brunch: guide(
    ['Brunch aufteilen', 'Brunch'],
    ['Alle frühstücken, |zwei trinken Kaffee.', 'Brunch for all. |Coffee for two.'],
    [
      'Berechne Buffet, Heißgetränke und Extras beim gemeinsamen Frühstück. Kinderpreise kannst du separat eintragen.',
      'Split a breakfast buffet, coffees and extras. Enter reduced children’s prices separately.',
    ],
    ['Wie teilt ihr einen Familientisch?', 'How do you split a family breakfast?'],
    [
      'Drei Erwachsene zahlen je 18 € für das Buffet. Alex übernimmt den Kinderpreis von 8 € zusätzlich zum eigenen Anteil. Die beiden Kaffees teilen sich Mila und Tom. Prüft vor dem Eintragen, ob Getränke im Buffetpreis enthalten sind.',
      'Three adults pay €18 each for the buffet. Alex covers an extra €8 child ticket. Mila and Tom share the coffee bill. Check which drinks are included in the buffet price before entering them.',
    ],
    'Alex Mila Tom',
    [
      ['3 × Buffet', '3 × Buffet', 54, 1],
      ['Kinderbuffet', 'Child ticket', 8, 1, [0]],
      ['2 × Kaffee', '2 × Coffee', 7, 2, [1, 2]],
    ],
    ['restaurant', 'geburtstag', 'einkauf-teilen'],
  ),
  lieferdienst: guide(
    ['Lieferkosten teilen', 'Food delivery'],
    ['Eine Bestellung, |drei Wünsche.', 'One order, |three choices.'],
    [
      'Rechne verschiedene Gerichte, Liefergebühr und einen gemeinsamen Rabatt für eure Bestellung ab.',
      'Split individual dishes, delivery fees and a shared discount for one takeaway order.',
    ],
    ['Wie verteilt ihr einen Gutschein?', 'How do you share a voucher?'],
    [
      'Bei 6 € Rabatt für drei zieht ihr vor dem Eintragen je 2 € von den Gerichten ab. Aus 14 €, 12 € und 18 € werden 12 €, 10 € und 16 €. Die Liefergebühr von 3 € teilen alle drei. Prüft die Endsumme von 41 € gegen den Beleg.',
      'For a €6 voucher split evenly, subtract €2 from each dish first. €14, €12 and €18 become €12, €10 and €16. All three share the €3 delivery fee. Check the €41 total against the receipt.',
    ],
    'Kim Ben Lea',
    [
      ['Pizza', 'Pizza', 12, 0, [0]],
      ['Salat', 'Salad', 10, 0, [1]],
      ['Pasta', 'Pasta', 16, 0, [2]],
      ['Lieferung', 'Delivery', 3, 0],
    ],
    ['restaurant', 'wg', 'brunch'],
  ),
  'nebenkosten-wg': guide(
    ['WG-Nachzahlung', 'Utility adjustment'],
    ['Nachzahlung nach |dem Auszug.', 'A bill after |moving out.'],
    [
      'Verteilt eine Nebenkostennachzahlung nach belegten Monaten, wenn im Laufe des Jahres jemand in eurer WG gewechselt hat.',
      'Split a utility adjustment by months of occupancy when a flatmate moves out during the year.',
    ],
    ['Wie zählt ihr die Monate bei einem Wechsel?', 'How do you count occupancy months?'],
    [
      'Bei einer gleichmäßigen Verteilung von 240 € auf zwölf Monate entfallen 20 € auf jeden Monat. Ben zieht Ende März aus, Ada im April ein. Mit Liv als zweiter Person zahlt Ben 30 €, Ada 90 € und Liv 120 €. Nutzt für ungleichen Verbrauch die tatsächlichen Teilbeträge.',
      'Spreading €240 evenly over twelve months gives €20 a month. Ben leaves in March and Ada arrives in April. With Liv there throughout, Ben pays €30, Ada €90 and Liv €120. For uneven usage enter actual period costs instead.',
    ],
    'Liv Ben Ada',
    [
      ['Januar bis März', 'January to March', 60, 0, [0, 1]],
      ['April bis Dezember', 'April to December', 180, 0, [0, 2]],
    ],
    ['miete', 'wg', 'umzugskosten'],
  ),
}
