// The people are ordered as in each example. Each expense carries a payer and
// optionally a subset of participants. Omit the subset for the whole group.
function guide(label, heading, description, question, answer, followUp, people, rows, related) {
  return {
    page: [label, heading, description],
    question,
    answer,
    followUp,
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
      'Teile Spritkosten mit Mitfahrern, die unterschiedlich weit fahren. Gib pro Teilstrecke die Kosten für Benzin und Maut ein und wähle die Mitfahrer aus.',
      'Split fuel costs when passengers travel different distances. Enter petrol costs and tolls for each leg, then select who was in the car.',
    ],
    [
      'Wie teile ich die Spritkosten, wenn jemand später zusteigt?',
      'How do we split fuel costs if someone joins halfway?',
    ],
    [
      'Lege für jede Besetzung eine eigene Etappe an. Bis Innsbruck teilen Liv und Ben 36 € durch zwei. Danach kommt Ada dazu. Von 48 € Benzin und 12 € Maut zahlt sie ein Drittel, also 20 €. Liv und Ben kommen mit der ersten Etappe auf je 38 €.',
      'Start a new leg whenever a passenger joins or leaves. Liv and Ben split €36 to Innsbruck. Ada joins them for the next €48 of fuel and €12 in tolls. Her third comes to €20. Including the first leg, Liv and Ben owe €38 each.',
    ],
    {
      question: ['Wie rechne ich mit nur einem Tankbeleg?', 'What if I only have one fuel receipt?'],
      answer: [
        'Wenn ihr den Verbrauch nach Strecke schätzt, teilt den Beleg zuerst nach Kilometern auf. Bei 300 von 500 km entfallen 60 % der Tankkosten auf die erste Etappe. Die Maut erfasst du dort, wo sie anfällt.',
        'To estimate fuel use by distance, split the receipt by mileage first. If you drove 300 of 500 km on the first leg, assign 60% of the fuel bill to that leg. Add tolls separately where you paid them.',
      ],
    },
    'Liv Ben Ada',
    [
      ['Bis Innsbruck', 'To Innsbruck', 36, 0, [0, 1]],
      ['Bis zum See', 'To the lake', 48, 1],
      ['Maut', 'Tolls', 12, 2],
    ],
    ['taxi-teilen', 'reisen', 'ferienhaus-kosten'],
  ),
  'ferienhaus-kosten': guide(
    ['Ferienhauskosten teilen', 'Split rental costs'],
    ['Nicht alle bleiben |gleich lang.', 'Different stays, |one house.'],
    [
      'Teile die Kosten der Ferienwohnung nach Nächten auf. Wähle für jede Nacht die anwesenden Gäste aus und verteile die Endreinigung separat.',
      'Split a holiday rental when friends stay different numbers of nights. Divide each night’s price among the guests present and share the cleaning fee separately.',
    ],
    [
      'Wie teilen wir das Ferienhaus bei unterschiedlicher Aufenthaltsdauer?',
      'How do we split a rental if one guest arrives a day later?',
    ],
    [
      'Teilt jede Nacht durch die Gäste, die da waren. Am Freitag zahlen Liv und Ben je 90 € für die Wohnung. Am Samstag teilen sie die 180 € mit Ada und zahlen je 60 €. Dazu kommen für alle je 15 € Reinigung. Von 405 € entfallen damit je 165 € auf Liv und Ben und 75 € auf Ada.',
      'Divide each night’s price by the guests staying that night. Liv and Ben pay €90 each on Friday. Ada joins on Saturday, so the €180 night costs €60 each. With €15 each for cleaning, Liv and Ben pay €165 apiece and Ada pays €75. That covers the full €405.',
    ],
    {
      question: ['Muss ich jede Nacht einzeln eintragen?', 'Do I need a separate entry for every night?'],
      answer: [
        'Fasse Nächte mit denselben Gästen und derselben zahlenden Person zusammen. Sobald jemand anreist oder abreist, beginnst du einen neuen Posten.',
        'Combine nights with the same guests and payer into one expense. Start a new entry when someone arrives or leaves.',
      ],
    },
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
      'Rechne Camping, Proviant und Shuttle für euer Festival ab. Zieh erstattetes Pfand ab und teile die Fahrt nur unter denen, die im Bus saßen.',
      'Settle festival costs for your group. Deduct refunded deposits, split food and camping, and charge the shuttle only to the friends who rode it.',
    ],
    [
      'Wie rechne ich das Müllpfand beim Festival ab?',
      'How do we account for a returned festival deposit?',
    ],
    [
      'Zieh das zurückgezahlte Pfand vom ursprünglichen Betrag ab. Ben hat 116 € bezahlt und 20 € zurückbekommen. Trage 96 € für den Platz ein. Mit 56 € Proviant sind das für vier Freunde je 38 €. Ida und Noa zahlen für den Shuttle zusätzlich je 9 €.',
      'Subtract the refund from the original charge. Ben paid €116 and got €20 back, so enter €96 for camping. Add €56 for supplies and each of the four friends owes €38. Ida and Noa also owe €9 each for the shuttle.',
    ],
    {
      question: ['Was passiert, wenn eine andere Person das Pfand zurückbekommt?', 'What if a different friend collects the refund?'],
      answer: [
        'Gib das Pfand zuerst der Person zurück, die es ausgelegt hat. Dann passt der reduzierte Betrag im Rechner zu dem, was diese Person tatsächlich bezahlt hat.',
        'Pass the refund back to the friend who paid the deposit first. The reduced amount in the calculator will then match what that friend actually spent.',
      ],
    },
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
      'Teile die Hütte mit allen und die Skipässe nur mit den Skifahrern. Der Rechner trennt Unterkunft, Ausrüstung und Liftkosten für eure Gruppe.',
      'Divide chalet costs among all guests, then assign lift passes and ski hire separately. Friends who hike or bring their own skis only pay for what they use.',
    ],
    [
      'Wie teilen wir die Kosten, wenn nicht alle Ski fahren?',
      'How do we split a ski trip with non-skiers?',
    ],
    [
      'Teilt die Unterkunft durch alle Gäste und wählt für die Skipässe nur die Skifahrer aus. Max wandert und zahlt 90 € für die Hütte. Kim zahlt mit Skipass 151 €. Liv und Jan leihen für je 29 € Ski und kommen damit auf je 180 €.',
      'Split the chalet among everyone and select only the skiers for lift passes. Max goes hiking and pays €90 for the chalet. Kim adds a pass and pays €151. Liv and Jan rent skis for €29 each, bringing their totals to €180 each.',
    ],
    {
      question: ['Wie trage ich verschieden teure Skipässe ein?', 'What if lift passes cost different amounts?'],
      answer: [
        'Erfasse Tageskarten und Wochenpässe getrennt. Wähle bei jedem Preis nur die Personen aus, die genau diesen Pass haben.',
        'Enter day passes and week passes separately. For each price, select just the people who bought that type of pass.',
      ],
    },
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
      'Berechne die Campingkosten für unterschiedlich belegte Zelte. Teile Platzgebühr, Strom und Zeltpauschalen unter den jeweiligen Gästen auf.',
      'Work out each camper’s share when tents have different numbers of guests. Split pitch fees, electricity and per-person charges separately.',
    ],
    [
      'Wie teilen wir den Campingplatz, wenn jemand allein zeltet?',
      'How do we split campsite fees if one person has a tent to themselves?',
    ],
    [
      'Verteile die Pauschale pro Zelt auf seine Gäste. Liv und Pia teilen sich 24 € fürs Zelt und 8 € Strom. Mit je 9 € Platzgebühr zahlen sie je 25 €. Noa hat ein eigenes Zelt und zahlt 24 € plus 9 €, also 33 €.',
      'Split each tent fee among the people sleeping in it. Liv and Pia share a €24 tent fee and €8 for electricity. With the €9 guest fee, each pays €25. Noa sleeps alone and pays €24 plus €9, or €33.',
    ],
    {
      question: ['Wie teilen wir einen gemeinsamen Stromanschluss?', 'How do we split a shared electricity hookup?'],
      answer: [
        'Trage den Anschluss einmal ein. Wähle alle aus, die ihn nutzen, auch wenn sie in verschiedenen Zelten schlafen.',
        'Enter the hookup fee once and select everyone using it, even if they sleep in different tents.',
      ],
    },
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
    ['Taxikosten teilen', 'Split a taxi fare'],
    ['Drei Stopps. |Ein Taxi.', 'Three stops. |One taxi.'],
    [
      'Teile eine Taxifahrt nach Ausstiegen. Gib die Kosten jeder Teilstrecke ein und sieh, wie viel die Mitfahrenden bis zu ihrem Stopp zahlen.',
      'Split a taxi fare when friends get out at different stops. Use the meter readings to work out each leg and see how much each passenger owes.',
    ],
    [
      'Wie teile ich ein Taxi, wenn alle woanders aussteigen?',
      'How do I split a taxi fare when friends get out at different stops?',
    ],
    [
      'Teile jede Teilstrecke durch die Personen, die noch im Taxi sitzen. Zeigt das Taxameter 18 €, 30 € und 39 €, trägst du 18 €, 12 € und 9 € ein. Ben steigt zuerst aus und zahlt 6 €, Liv zahlt 12 € und Ada für die ganze Fahrt 21 €.',
      'Divide each leg among the passengers still in the taxi. If the meter reads €18, €30 and €39, enter €18, €12 and €9. Ben gets out first and pays €6. Liv pays €12 and Ada pays €21 for riding all the way.',
    ],
    {
      question: ['Was mache ich bei einem Festpreis?', 'What if the driver charged a flat fare?'],
      answer: [
        'Vereinbart vorab, ob ihr gleich teilt oder die Abschnitte nach Entfernung gewichtet. Bei einem Festpreis von 40 € und zwei gleich langen Etappen kannst du zum Beispiel zweimal 20 € eintragen.',
        'Agree on an equal split or divide the fare by distance. For a €40 ride with two equally long legs, you could enter €20 for each leg and select the passengers separately.',
      ],
    },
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
      'Berechne den Beitrag zum Gruppengeschenk. Wenn mehrere Leute Gutschein, Karte und Versand bezahlt haben, zeigt Equa, wer noch wem Geld gibt.',
      'Work out each person’s contribution to a group gift. Include the card and postage to see who needs paying back when several friends chipped in.',
    ],
    [
      'Wie viel gibt jeder zum Gruppengeschenk dazu?',
      'How much should each person contribute to a group gift?',
    ],
    [
      'Addiert alle Kosten und teilt sie durch die Zahl der Schenkenden. Gutschein, Karte und Versand kosten 78 €, 4 € und 6 €. Zu viert zahlt ihr je 22 €. Kim hat bereits 78 € ausgelegt und bekommt deshalb noch 56 € zurück.',
      'Add up the costs and divide by the number of people giving the gift. A €78 voucher, a €4 card and €6 postage total €88. Four friends contribute €22 each. Kim paid €78 up front, so the others owe Kim €56 altogether.',
    ],
    {
      question: ['Muss die beschenkte Person mit in die Gruppe?', 'Should I include the person receiving the gift?'],
      answer: [
        'Nimm nur die Schenkenden auf. Wer schon die Karte gekauft hat, bleibt dabei und trägt die Karte als eigene Ausgabe ein.',
        'Include only the contributors. If someone already bought the card, add them to the group and record the card as their expense.',
      ],
    },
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
      'Teile das Geburtstagsessen unter den Gästen auf, auch wenn das Geburtstagskind bezahlt hat. Getränke kannst du einzelnen Personen zuordnen.',
      'Split a birthday dinner among friends even if the guest of honour paid the bill. Assign drinks separately and see who should pay them back.',
    ],
    [
      'Wie laden wir das Geburtstagskind ein, wenn es schon bezahlt hat?',
      'How do we treat the birthday guest if they already paid?',
    ],
    [
      'Lass Ada unter „Bezahlt von“ stehen und wähle sie bei „Für“ ab. Drei Freunde teilen sich die 96 € fürs Essen. Liv und Ben zahlen je 11 € für die Cocktails dazu. Ada bekommt 43 € von Liv, 43 € von Ben und 32 € von Max zurück.',
      'Keep Ada under “Paid by” and deselect her under “For”. Three friends split €96 for food. Liv and Ben each add €11 for cocktails. Ada gets €43 from Liv, €43 from Ben and €32 from Max.',
    ],
    {
      question: ['Und wenn wir nur das Essen schenken?', 'What if we only want to cover the food?'],
      answer: [
        'Erfasse die Getränke als eigene Posten. Wähle Ada bei ihrem Getränk wieder aus, damit sie diesen Teil selbst übernimmt.',
        'Enter drinks separately. Select Ada for her own drink so she covers that part of the bill herself.',
      ],
    },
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
      'Teile beim Grillen Kohle und Beilagen mit allen. Fleisch und Grillkäse zahlen nur die Gäste, die davon gegessen haben.',
      'Split charcoal and sides across the whole barbecue. Assign meat and grilling cheese to the friends who ate them, even on a single receipt.',
    ],
    [
      'Wie teilen wir Grillkosten bei unterschiedlichen Menüs?',
      'How do we split barbecue costs when people eat different things?',
    ],
    [
      'Fasse Artikel zusammen, die dieselben Personen teilen. Kohle, Brot und Salate kosten für vier Gäste 28 €, also je 7 €. Liv und Ben zahlen mit Grillkäse je 12 €. Noa und Pia teilen sich das Fleisch und kommen auf je 16 €.',
      'Group items by who shared them. Charcoal, bread and salads cost €28 for four people, or €7 each. With the cheese, Liv and Ben pay €12 each. Noa and Pia share the meat and pay €16 each.',
    ],
    {
      question: ['Was, wenn zwei Leute eingekauft haben?', 'What if two friends did the shopping?'],
      answer: [
        'Lege pro Einkauf eigene Posten an, auch für gemeinsame Zutaten. So kannst du bei jedem Posten die richtige Person unter „Bezahlt von“ auswählen.',
        'Keep purchases from different shoppers separate, even for shared ingredients. Choose the correct person under “Paid by” for each expense.',
      ],
    },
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
      'Wer zahlt den Kaffee und wem gehört das Shampoo? Trenne private Artikel vom gemeinsamen WG-Einkauf und prüfe die Summe am Kassenbon.',
      'Separate personal items from shared groceries on a single receipt. Choose who shares the coffee, who bought shampoo and what everyone owes.',
    ],
    [
      'Wie teile ich einen Kassenbon mit privaten Einkäufen?',
      'How do I split a grocery receipt that includes personal items?',
    ],
    [
      'Zieh private Artikel vom Gesamtbetrag ab und trage sie einzeln ein. Vom 54-€-Bon gehen 9 € für Bens Shampoo und 12 € für Kaffee für Liv und Ada ab. Die übrigen 33 € teilen alle drei. Ben zahlt 20 €, Liv und Ada je 17 €.',
      'Subtract personal items from the total and enter them separately. Take Ben’s €9 shampoo and €12 of coffee for Liv and Ada off a €54 receipt. All three share the remaining €33. Ben pays €20, Liv and Ada €17 each.',
    ],
    {
      question: ['Wie vermeide ich, dass etwas doppelt zählt?', 'How can I check for double counting?'],
      answer: [
        'Vergleiche die Summe der Posten mit dem Bon. Hier ergeben 33 € Haushalt, 9 € Shampoo und 12 € Kaffee genau 54 €. Der Gesamtbon ist damit schon erfasst.',
        'Check the entries against the receipt. The €33 household shop, €9 shampoo and €12 coffee already add up to €54, so leave out the receipt total.',
      ],
    },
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
      'Teile die Kosten für einen gemeinsamen Umzug. Rechne Transporter und Benzin zusammen ab und ordne Kartons oder Extras einzelnen Personen zu.',
      'Share the cost of a moving van and fuel. Assign boxes to one person and see how much is left to repay after both people have paid part of the bill.',
    ],
    [
      'Wie teilen wir einen Umzugswagen, wenn beide etwas bezahlt haben?',
      'How do we settle moving costs if we both paid for something?',
    ],
    [
      'Teilt gemeinsame Kosten zuerst und verrechnet dann eure Auslagen. Liv zahlt 85 € für den Transporter, Tom 27 € für Benzin. Das sind je 56 €. Tom kauft für sich Kartons für 16 €. Von seinen 72 € hat er 43 € bezahlt. Er gibt Liv noch 29 €.',
      'Split shared costs first, then subtract what each person paid. Liv spends €85 on the van and Tom pays €27 for fuel. That works out to €56 each. Tom adds €16 for his own boxes. He owes €72, has paid €43 and sends Liv €29.',
    ],
    {
      question: ['Zählt die Kaution zu den Umzugskosten?', 'Does the van deposit count as a moving expense?'],
      answer: [
        'Eine vollständig erstattete Kaution kostet euch am Ende nichts. Falls die Vermietung einen Teil einbehält, tragt nur diesen Betrag bei den Beteiligten ein.',
        'Leave out a deposit you get back in full. If the rental company keeps part of it, enter only the amount withheld and choose who shares it.',
      ],
    },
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
      'Berechne die Platzmiete für Tennis oder Padel bei einem Spielerwechsel. Teile jede Stunde nach Besetzung und rechne Leihschläger einzeln ab.',
      'Split court fees when someone leaves a doubles match early. Select the players for each hour and add racket hire only for those who need it.',
    ],
    [
      'Wie teilen wir die Platzmiete bei einem Spielerwechsel?',
      'How do we split court fees if a player swaps out?',
    ],
    [
      'Lege für jede Besetzung eine eigene Spielzeit an. Eine Stunde kostet 32 €, im Doppel also 8 € pro Person. Nach der ersten Stunde löst Ada Ben ab. Die drei, die durchspielen, zahlen je 16 €, Ben 8 € und Ada mit Leihschläger 12 €.',
      'Start a new entry when the line-up changes. A €32 hour costs €8 per player in doubles. Ada replaces Ben for the second hour. The three who play both hours pay €16 each. Ben pays €8 and Ada pays €12 including racket hire.',
    ],
    {
      question: ['Wie rechne ich eine halbe Stunde ab?', 'What if someone plays for half an hour?'],
      answer: [
        'Bei 32 € Stundenpreis kostet eine halbe Stunde 16 €. Trage für diesen Abschnitt 16 € ein und wähle nur die Personen aus, die dann auf dem Platz waren.',
        'At €32 an hour, half an hour costs €16. Enter €16 for that period and select the players who were on court then.',
      ],
    },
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
      'Teile die Brunchrechnung mit Buffet, Kinderpreis und Kaffee. Im Rechner wählst du, wer für die Kinder zahlt und wer die Getränke teilt.',
      'Split a brunch buffet with different prices for adults and children. Assign a child’s meal to one adult and share coffee only among those who ordered it.',
    ],
    [
      'Wie teile ich beim Brunch Kinderpreise und Getränke auf?',
      'How do I split brunch when children pay less?',
    ],
    [
      'Trage das Kinderbuffet bei der Person ein, die es übernimmt. Drei Erwachsene zahlen je 18 €. Alex zahlt mit dem Kinderpreis von 8 € insgesamt 26 €. Mila und Tom teilen sich Kaffee für 7 € und zahlen damit je 21,50 €.',
      'Assign the child’s buffet to the adult covering it. Three adults pay €18 each. Alex covers an extra €8 for a child and pays €26 in total. Mila and Tom share €7 of coffee, bringing their totals to €21.50 each.',
    ],
    {
      question: ['Wie teilen sich zwei Eltern den Kinderpreis?', 'How can two parents share the cost of a child’s meal?'],
      answer: [
        'Wähle beim Kinderbuffet beide Elternteile aus. Bei einem Preis von 8 € erhöht sich ihr Anteil jeweils um 4 €.',
        'Select both parents for the child’s buffet. An €8 meal adds €4 to each parent’s share.',
      ],
    },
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
      'Teile eine Sammelbestellung nach Gerichten auf. Rechne einen Gutschein ein, verteile die Liefergebühr und prüfe, wer dir noch Geld schuldet.',
      'Split a food delivery order by dish. Deduct a shared discount, divide the delivery fee and check how much each friend needs to pay back.',
    ],
    [
      'Wie teile ich einen Gutschein und die Liefergebühr auf?',
      'How do I split a discount and the delivery fee?',
    ],
    [
      'Wenn ihr den Gutschein gleich teilt, zieh den Rabatt vor der Eingabe ab. Bei 6 € für drei werden aus 14 €, 12 € und 18 € jeweils 12 €, 10 € und 16 €. Dazu kommt je 1 € Liefergebühr. Kim zahlt 13 €, Ben 11 € und Lea 17 €.',
      'For an equal split, deduct the discount before entering prices. A €6 voucher takes €2 off each dish, so €14, €12 and €18 become €12, €10 and €16. Add €1 each for delivery. Kim pays €13, Ben €11 and Lea €17.',
    ],
    {
      question: ['Und wenn nur ein Gericht reduziert war?', 'What if only one dish was discounted?'],
      answer: [
        'Trage für dieses Gericht den reduzierten Preis ein. Lass die anderen Preise unverändert und erfasse die Liefergebühr einmal für die ganze Gruppe.',
        'Enter the reduced price for that dish and leave the other prices as they are. Add the delivery fee once for the whole group.',
      ],
    },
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
      'Teile eine WG-Nachzahlung nach Monaten auf. Wähle für jeden Zeitraum die damaligen Mitbewohner aus und berechne den Anteil nach einem Auszug.',
      'Divide a utility bill between former and current flatmates. Choose who lived in the flat during each period to calculate their share of the balance.',
    ],
    [
      'Wie teilen wir eine Nachzahlung nach einem WG-Wechsel?',
      'How do we divide a utility bill after a flatmate moves out?',
    ],
    [
      'Bei gleichmäßiger Verteilung teilt ihr 240 € durch zwölf Monate. Von Januar bis März teilen Ben und Liv 60 €. Von April bis Dezember teilen Ada und Liv 180 €. Ben übernimmt damit 30 €, Ada 90 € und Liv für das ganze Jahr 120 €.',
      'For an even monthly split, divide €240 by twelve. Ben and Liv split €60 for January to March. Ada and Liv split €180 for April to December. That comes to €30 for Ben, €90 for Ada and €120 for Liv, who stayed all year.',
    ],
    {
      question: ['Wie nutze ich unterschiedliche Verbrauchswerte?', 'What if usage varies over the year?'],
      answer: [
        'Wenn dir die Kosten pro Zeitraum vorliegen, nimm diese Eurobeträge statt des Monatsdurchschnitts. Ordne jede Summe den Personen zu, die damals dort gewohnt haben.',
        'If you have the actual cost for each period, use those amounts instead of a monthly average. Assign each charge to the people living there at the time.',
      ],
    },
    'Liv Ben Ada',
    [
      ['Januar bis März', 'January to March', 60, 0, [0, 1]],
      ['April bis Dezember', 'April to December', 180, 0, [0, 2]],
    ],
    ['miete', 'wg', 'umzugskosten'],
  ),
}
