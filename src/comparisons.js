export const comparisons = {
  'kittysplit-alternative': {
    kind: 'comparison',
    title: [
      'Kittysplit-Alternative für eine einzelne Abrechnung – Equa',
      'Kittysplit alternative for one-off expenses – Equa',
    ],
    page: [
      ['Kittysplit oder Equa', 'Kittysplit or Equa'],
      ['Ein Link |für alle?', 'One link |for everyone?'],
      [
        'Vergleiche Kittysplit und Equa für einen Ausflug. Entscheidend ist, ob alle noch Beträge eintragen oder eine Person die fertige Abrechnung verschickt.',
        'Compare Kittysplit and Equa for a day trip. Decide whether everyone still needs to enter expenses or one person can send the final figures.',
      ],
    ],
    related: ['rechner', 'reisen', 'kosten-nach-anteilen'],
    sources: ['kitty'],
    question: [
      'Wann eignet sich Equa als Alternative zu Kittysplit?',
      'When is Equa an alternative to Kittysplit?',
    ],
    answer: [
      'Wenn du alle Belege schon hast, kannst du sie in Equa ohne Konto eintragen und die Überweisungen als Text teilen. Bei Kittysplit kannst du einen Link zur Gruppe verschicken, damit andere ihre eigenen Ausgaben ergänzen. Auch dort ist ein Einstieg ohne Registrierung möglich.',
      'If you already have the receipts, enter them in Equa without an account and send the transfers as text. Kittysplit lets you share a group link so friends can add their own expenses. You can start there without registering too.',
    ],
    sections: [
      {
        heading: ['Was passiert bei drei Belegen?', 'How would three receipts work?'],
        copy: [
          'Liv zahlt 75 € fürs Boot, Ben 30 € für Snacks und Ada 15 € fürs Parken. Alle drei teilen alles. Jeder trägt 40 €. In der Nachricht an die Gruppe steht, dass Ben 10 € und Ada 25 € an Liv zahlen.',
          'Liv pays €75 for the boat, Ben €30 for snacks and Ada €15 for parking. All three share everything. Each owes €40. The message to the group says Ben sends Liv €10 and Ada sends her €25.',
        ],
      },
      {
        heading: ['Wann lohnt sich die gemeinsame Liste?', 'When does a shared list help?'],
        copy: [
          'Wenn Ben den Parkbeleg erst später findet und selbst eintragen möchte, ist ein gemeinsamer Link praktisch. Bei Equa ändert die Person mit dem geöffneten Rechner die Beträge und teilt den neuen Stand. Eine schon versendete Nachricht aktualisiert sich nicht.',
          'If Ben finds the parking receipt later and wants to enter it himself, a shared link is useful. In Equa the person with the open calculator edits the amounts and sends an updated summary. Earlier messages will stay as sent.',
        ],
      },
    ],
    followUp: {
      question: [
        'Kann ich ungleiche Anteile ohne Gruppenliste berechnen?',
        'Can I split unequal shares without a shared list?',
      ],
      answer: [
        'Ja. Nutze den Anteilsrechner, wenn ihr eine einzelne Ausgabe zum Beispiel im Verhältnis 2 zu 1 aufteilt. Der normale Gruppenrechner verteilt jeden Posten gleich auf die ausgewählten Namen.',
        'Yes. Use the ratio calculator for a single cost split, for example, two to one. The standard group calculator divides each item equally among the selected names.',
      ],
    },
  },
  'billzer-alternative': {
    kind: 'comparison',
    title: [
      'Billzer-Alternative für gemischte Einkäufe – Equa',
      'Billzer alternative for groceries with personal items – Equa',
    ],
    page: [
      ['Billzer oder Equa', 'Billzer or Equa'],
      ['Ein Bon, |drei Personen.', 'One receipt, |three people.'],
      [
        'Billzer und Equa können einzelne Personen bei einer Ausgabe auslassen. Sieh an einem WG-Bon, wie du gemeinsame und private Artikel abrechnest.',
        'Billzer and Equa both let you leave people out of an expense. See how to separate household supplies from personal items on one receipt.',
      ],
    ],
    related: ['einkauf-teilen', 'wg', 'rechner'],
    sources: ['billzer'],
    question: [
      'Welche Alternative zu Billzer passt für einen gemischten Einkauf?',
      'What can I use instead of Billzer for a mixed grocery bill?',
    ],
    answer: [
      'Billzer berechnet offene Zahlungen in einer Gruppe und erlaubt Ausnahmen je Ausgabe. Bei Equa kannst du direkt im Einkaufsrechner mit einem Beispielbon starten. Jeder Posten hat eine zahlende Person und eine eigene Auswahl der Beteiligten.',
      'Billzer works out group repayments and lets you exclude people from individual expenses. Equa’s grocery calculator starts with a sample receipt. Each line has its own payer and a selection of people sharing the cost.',
    ],
    sections: [
      {
        heading: ['Wie teile ich einen Bon über 42 €?', 'How do I split a €42 receipt?'],
        copy: [
          'Ben zahlt 30 € für alle drei, 8 € für Kaffee für Liv und Ada und 4 € für sein Shampoo. Die gemeinsame Basis sind je 10 €. Liv und Ada zahlen mit Kaffee je 14 €, Ben mit Shampoo ebenfalls 14 €. Beide geben Ben je 14 €.',
          'Ben pays €30 for all three flatmates, €8 for coffee for Liv and Ada and €4 for his own shampoo. Everyone starts at €10. Liv and Ada each owe €14 with coffee, and Ben owes €14 including shampoo. Liv and Ada each send Ben €14.',
        ],
      },
      {
        heading: ['Und wenn das Shampoo 7 € kostet?', 'What if the shampoo costs €7?'],
        copy: [
          'Ändere nur den privaten Posten. Der Bon steigt auf 45 €, Bens eigener Anteil auf 17 €. Liv und Ada geben ihm weiterhin je 14 €. Mit dieser Probe erkennst du, ob du die richtigen Namen ausgewählt hast.',
          'Change just the personal item. The bill rises to €45 and Ben’s share to €17. Liv and Ada still send him €14 each. That is a quick check that you selected the right names.',
        ],
      },
    ],
    followUp: {
      question: ['Wann nutze ich den WG-Rechner?', 'When should I use the household calculator?'],
      answer: [
        'Wenn Strom, Putzmittel und weitere Belege verschiedener Mitbewohner offen sind, trage sie zusammen ein. Lass Einkäufe weg, die ihr bereits abgerechnet habt.',
        'If electricity, cleaning supplies and other receipts paid by different flatmates are outstanding, enter them together. Include the grocery items once and leave out any purchases you have settled already.',
      ],
    },
  },
  'klusek-alternative': {
    kind: 'comparison',
    title: [
      'Klusek-Alternative – Restaurantrechnung mit Trinkgeld – Equa',
      'Klusek alternative for itemised restaurant bills – Equa',
    ],
    page: [
      ['Klusek oder Equa', 'Klusek or Equa'],
      ['Was steht |auf dem Bon?', 'What’s on |the receipt?'],
      [
        'Vergleiche die Restaurantrechner von Klusek und Equa für geteilte Gerichte, Trinkgeld und eine separat ausgewiesene Steuer auf dem Bon.',
        'Compare Klusek and Equa for a meal with shared dishes, a tip and a separate tax line. See which amounts to enter from the receipt.',
      ],
    ],
    related: ['restaurant', 'rechnung-im-restaurant', 'trinkgeldrechner'],
    sources: ['klusek'],
    question: [
      'Wann passt welcher Restaurantrechner?',
      'Which restaurant calculator fits the bill?',
    ],
    answer: [
      'Beide Rechner teilen Gerichte unter ausgewählten Gästen. Klusek hat eigene Eingaben für Steuer und Trinkgeld. Bei Equa gibst du die Endpreise der Gerichte inklusive bereits enthaltener Steuer ein und wählst einen Prozentsatz für das Trinkgeld.',
      'Both tools split dishes among selected guests. Klusek has separate controls for tax and tip. In Equa, enter the final item prices including any tax already in them, then choose a tip percentage.',
    ],
    sections: [
      {
        heading: [
          'Wie viel zahlt jeder bei einer geteilten Vorspeise?',
          'What does each diner owe for a shared starter?',
        ],
        copy: [
          'Eine Vorspeise für 12 € geht an zwei Gäste. Liv bestellt für 18 €, Ben für 12 €. Vor dem Trinkgeld zahlt Liv 24 € und Ben 18 €. Bei 10 % Trinkgeld werden daraus 26,40 € und 19,80 €. Die Summe ist 46,20 €.',
          'Two guests share a €12 starter. Liv orders an €18 main and Ben a €12 main. Their shares before the tip are €24 and €18. Adding 10% gives €26.40 and €19.80, a total of €46.20.',
        ],
      },
      {
        heading: [
          'Die Steuer steht zusätzlich auf dem Bon. Was nun?',
          'What if tax is added separately at the bottom?',
        ],
        copy: [
          'Wenn du die Steuer separat proportional zu den Bestellungen berechnen willst, bietet Klusek dafür ein eigenes Feld. In Equa brauchst du hierfür die Endpreise je Gericht. Eine bereits enthaltene Steuer darf bei der Summenprobe kein zweites Mal hinzukommen.',
          'If you want to allocate the separate tax proportionally, Klusek provides a dedicated field. In Equa you need final prices per item for this method. When checking the total, count tax already included in prices just once.',
        ],
      },
    ],
    followUp: {
      question: [
        'Was ist bei einem gleichen Anteil für alle einfacher?',
        'What if everyone wants to pay the same amount?',
      ],
      answer: [
        'Im Trinkgeldrechner reichen die Gesamtsumme, die Personenzahl und der Prozentsatz. Bei 42 € und 10 % zahlen zwei Gäste je 23,10 €.',
        'Use the tip calculator with just the bill, group size and percentage. A €42 bill with a 10% tip costs two diners €23.10 each.',
      ],
    },
  },
  'zeitrip-alternative': {
    kind: 'comparison',
    title: [
      'Zeitrip-Alternative zum Aufteilen von Reisekosten – Equa',
      'Zeitrip alternative for sharing travel expenses – Equa',
    ],
    page: [
      ['Zeitrip oder Equa', 'Zeitrip or Equa'],
      ['Reise geplant, |Kosten offen.', 'Trip over, |bills to settle.'],
      [
        'Zeitrip und Equa rechnen Reisekosten ohne Anmeldung ab. Vergleiche die Weitergabe als Link oder Text und die Eingabe bei mehreren Währungen.',
        'Zeitrip and Equa let you split travel costs without signing up. Compare links and text summaries and decide how to handle different currencies.',
      ],
    ],
    related: ['reisen', 'reisekosten-waehrungen', 'ferienhaus-aufteilen'],
    sources: ['zeit'],
    question: ['Wann nehme ich Zeitrip und wann Equa?', 'When should I use Zeitrip or Equa?'],
    answer: [
      'Der Zeitrip-Rechner bietet eine Währungsauswahl und einen Link, der die Rechendaten enthält. Der Equa-Reiserechner verarbeitet Eurobeträge und erstellt eine Nachricht mit den Anteilen und offenen Zahlungen. Für ungleiche Aufenthalte gibt es eigene Rechner.',
      'Zeitrip’s calculator offers a choice of currency and a share link containing the calculation data. Equa’s trip calculator takes amounts in euros and prepares a text summary of shares and outstanding payments. Separate calculators cover unequal stays.',
    ],
    sections: [
      {
        heading: [
          'Was steht nach einem Ausflug in der Nachricht?',
          'What goes into the summary after an outing?',
        ],
        copy: [
          'Ada zahlt 90 € für den Zug für drei Leute. Ben zahlt 24 € für ein Museum, das nur Liv und Ben besuchen. Ada trägt 30 €, die anderen je 42 €. Liv gibt Ada 42 €, Ben gibt ihr noch 18 €.',
          'Ada pays €90 for three train tickets. Ben pays €24 for a museum visit for himself and Liv. Ada’s share is €30, the others owe €42 each. Liv sends Ada €42 and Ben sends her €18.',
        ],
      },
      {
        heading: ['Was muss ich vor dem Teilen prüfen?', 'What should I check before sharing?'],
        copy: [
          'Prüfe Namen, Beträge und Empfänger. Bei Zeitrip reist die Berechnung im Link mit. In Equa kopierst du den Text und kannst ihn vor dem Versand in deiner Nachrichten-App kürzen. Spätere Änderungen musst du neu verschicken.',
          'Check names, amounts and recipients. A Zeitrip link carries the calculation with it. With Equa you can copy and shorten the text in your messaging app before sending it. Send any later corrections separately.',
        ],
      },
    ],
    followUp: {
      question: [
        'Kann ich Euro und andere Währungen direkt addieren?',
        'Can I mix euros and other currencies in Equa?',
      ],
      answer: [
        'Rechne die Beträge vor der Eingabe in Euro um. Liegt eine Kartenabbuchung in Euro vor, kannst du diesen Betrag übernehmen. Im Ratgeber findest du auch ein Beispiel für Bargeld.',
        'Convert amounts to euros first. If your card statement already shows the euro amount, use that figure. The currency guide also covers cash.',
      ],
    },
  },
  'splitwise-oder-tricount': {
    kind: 'comparison',
    title: [
      'Splitwise oder Tricount für die Reise? – Equa',
      'Splitwise vs Tricount for trips – How to choose – Equa',
    ],
    page: [
      ['Splitwise oder Tricount', 'Splitwise or Tricount'],
      ['Wer trägt |die Reise ein?', 'Who logs |the trip?'],
      [
        'Vergleiche Splitwise, Tricount und Equa für eine Reise. Prüfe, wer Belege einträgt, wie ihr ungleich teilt und ob ihr einen Scanner braucht.',
        'Compare Splitwise, Tricount and Equa for a trip. Decide who enters receipts, how to handle unequal shares and whether you need a scanner.',
      ],
    ],
    related: [
      'rechner',
      'splitwise-alternative',
      'tricount-alternative',
      'kosten-prozentual-teilen',
    ],
    sources: ['splitwise', 'pro', 'tricount'],
    question: ['Worauf kommt es bei der Wahl an?', 'How do I choose a tool for a group trip?'],
    answer: [
      'Für laufende Salden und eine Aufteilung in Prozent lohnt ein Blick auf Splitwise. Bei Tricount können alle Beteiligten eigene Ausgaben ergänzen und ungleich aufteilen. Wenn eine Person am Ende die gesammelten Belege abrechnet, reicht oft ein Webrechner wie Equa.',
      'For ongoing balances and percentage splits, look at Splitwise. Tricount lets participants add their own expenses and split costs unevenly. If one person settles all receipts at the end, a web calculator such as Equa may be enough.',
    ],
    sections: [
      {
        heading: [
          'Was bedeutet „ungleich“ bei einem Mietwagen?',
          'What does an unequal rental car split look like?',
        ],
        copy: [
          'Von 300 € sollen zwei Fahrer je 40 % und ein Mitfahrer 20 % übernehmen. Das sind 120 €, 120 € und 60 €. Splitwise nennt Prozente und Anteile ausdrücklich. Für diese einzelne Rechnung kannst du auch den Prozentrechner von Equa nutzen.',
          'Two drivers agree to pay 40% each and a passenger 20% of a €300 rental. That comes to €120, €120 and €60. Splitwise explicitly lists percentage and share splits. For this single cost you can also use Equa’s percentage calculator.',
        ],
      },
      {
        heading: ['Und bei einem langen Restaurantbon?', 'What about a long restaurant receipt?'],
        copy: [
          'Splitwise Pro führt Belegscan und Aufteilung nach Positionen auf. In Equa trägst du die Positionen von Hand ein. Wenn ihr nur die Rechnung gleich teilen wollt, genügen Gesamtbetrag, Trinkgeld und Anzahl der Gäste.',
          'Splitwise Pro lists receipt scanning and itemisation. Equa’s web calculator uses manual entry. If you only need an equal split, the bill total, tip and number of guests are enough.',
        ],
      },
    ],
    followUp: {
      question: [
        'Können Freunde die Equa-Abrechnung nachträglich ändern?',
        'Can friends edit the Equa summary later?',
      ],
      answer: [
        'Die Nachricht ist ein Zwischenstand. Wer den Rechner geöffnet hat, kann dort bis zum Schließen weiterarbeiten. Soll jeder fortlaufend Belege eintragen, wählt eine gemeinsame Liste wie bei Tricount.',
        'The message is a snapshot. The person with the open calculator can keep editing until they close the tab. For ongoing contributions from everyone, choose a shared list such as Tricount.',
      ],
    },
  },
  'kosten-teilen-ohne-anmeldung': {
    kind: 'comparison',
    title: [
      'Kosten teilen ohne Anmeldung – Webrechner im Vergleich – Equa',
      'Split bills without signing up – Compare web tools – Equa',
    ],
    page: [
      ['Ohne Anmeldung', 'No sign-up tools'],
      ['Ohne Konto |abrechnen.', 'No account |needed.'],
      [
        'Welcher Webrechner passt für einen Abend, eine gemeinsame Reise oder eine Gruppe mit mehreren Zahlern? Vergleiche Eingabe und Weitergabe der Rechnung.',
        'Which online bill splitter works for dinner, a trip or several people paying? Compare entering expenses and sharing the result without installing an app.',
      ],
    ],
    related: ['equa-split', 'kittysplit-alternative', 'billzer-alternative', 'rechner'],
    sources: ['kitty', 'billzer', 'zeit'],
    question: [
      'Wie teilen wir Kosten ohne Anmeldung?',
      'How can we split costs without signing up?',
    ],
    answer: [
      'Für eine fertige Liste kannst du die Ausgaben in Equa eingeben und das Ergebnis als Text verschicken. Sollen Freunde selbst weitere Belege ergänzen, bietet Kittysplit einen Gruppenlink ohne Registrierung an. Zeitrip bietet einen Reiserechner ohne Anmeldung und einen teilbaren Rechenstand.',
      'For a finished list, enter the expenses in Equa and send a text summary. If friends still need to add their own receipts, Kittysplit offers a group link without registration. Zeitrip offers a trip calculator without sign-up and a link to the calculation.',
    ],
    sections: [
      {
        heading: [
          'Eine Person hat alles bezahlt. Was brauchen wir?',
          'One person paid for everything. What do we need?',
        ],
        copy: [
          'Bei 96 € für vier Personen mit gleichen Anteilen reichen vier Namen und ein Betrag. Drei überweisen der zahlenden Person je 24 €. Gehören 12 € davon nur zu zwei Personen, teile 84 € durch vier und 12 € durch zwei. So entstehen Anteile von 27 €, 27 €, 21 € und 21 €.',
          'For €96 shared equally among four, enter four names and one amount. Three people send the payer €24 each. If €12 of that bill belongs to only two people, split €84 four ways and €12 two ways. The shares are €27, €27, €21 and €21.',
        ],
      },
      {
        heading: [
          'Mehrere Leute haben bezahlt. Was ändert sich?',
          'What changes when several people paid?',
        ],
        copy: [
          'Erfasse pro Ausgabe, wer sie bezahlt und wer sie geteilt hat. Billzer und der Equa-Gruppenrechner können einzelne Personen bei einer Ausgabe auslassen. Der Ausgleich ergibt sich aus der Differenz zwischen Zahlung und eigenem Anteil.',
          'For every cost, record the payer and the people sharing it. Billzer and Equa’s group calculator allow individual participants to be left out of an expense. The difference between each payment total and that person’s share determines the balance.',
        ],
      },
    ],
    followUp: {
      question: ['Was sieht die Gruppe nach dem Teilen?', 'What can friends see after sharing?'],
      answer: [
        'Eine Equa-Nachricht enthält Namen und Beträge. Bei Zeitrip enthält der Link selbst die Daten der Rechnung. Prüfe vor dem Weiterleiten, ob alle Empfänger diese Angaben sehen sollen.',
        'An Equa message includes names and amounts. A Zeitrip link contains the calculation data itself. Before forwarding either one, check that every recipient should see those details.',
      ],
    },
  },
}
