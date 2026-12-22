// The answer describes the example loaded by "Load example", never a visitor’s personal result.
export const calculatorAnswers = {
  rechner: {
    question: ['Wie berechnet Equa, wer wem Geld schuldet?', 'How does Equa work out who owes whom?'],
    answer: [
      'Equa zieht deinen Anteil von dem ab, was du bezahlt hast. Hast du 120 € ausgelegt und dein Anteil beträgt 70 €, bekommst du 50 € zurück. Der Rechner verrechnet alle Posten und zeigt die offenen Zahlungen. Das Geld überweist ihr selbst.',
      'Equa subtracts your share from what you paid. If you paid €120 and your share was €70, you get €50 back. The calculator combines all expenses and lists the payments needed to settle up. You send the money yourselves.',
    ],
    followUp: {
      question: ['Was ist, wenn jemand bei einer Ausgabe fehlt?', 'What if someone sat out an activity?'],
      answer: [
        'Wähle die Person bei dieser Ausgabe unter „Für“ ab. Sie bleibt in der Gruppe und teilt die anderen Posten weiterhin mit euch.',
        'Deselect that person under “For” on that expense. They stay in the group and still share the other items.',
      ],
    },
    related: ['equa-split', 'reisen', 'restaurant', 'wg', 'paare', 'geschenk-aufteilen'],
  },
  reisen: {
    question: ['Wie rechnen wir nach dem Urlaub ab, wenn mehrere bezahlt haben?', 'How do we settle up after a trip if several people paid?'],
    answer: [
      'Trage jeden Beleg einmal mit der Person ein, die bezahlt hat. Im Beispiel zahlt Liv 120 € fürs Boot, Ben 60 € fürs Essen und Ada 30 € fürs Taxi. Alle drei waren überall dabei. Von 210 € entfallen 70 € auf jede Person. Ben gibt Liv 10 €, Ada gibt ihr 40 €.',
      'Enter each receipt once and select who paid. In this example Liv paid €120 for the boat, Ben €60 for dinner and Ada €30 for the taxi. All three took part, so the €210 total comes to €70 each. Ben sends Liv €10 and Ada sends her €40.',
    ],
    followUp: {
      question: ['Was ändert sich, wenn Ada beim Essen fehlt?', 'What if Ada skips dinner?'],
      answer: [
        'Wähle Ada beim Abendessen ab. Liv und Ben teilen die 60 € zu zweit. Mit Boot und Taxi zahlen beide je 80 €, Ada nur 50 €. Ben und Ada geben Liv jetzt je 20 €.',
        'Deselect Ada for dinner. Liv and Ben now split the €60 meal between them. Including the boat and taxi, their shares are €80 each and Ada’s is €50. Ben and Ada each send Liv €20.',
      ],
    },
    related: ['ferienhaus-kosten', 'spritkosten-teilen', 'taxi-teilen', 'camping-kosten', 'skiurlaub-kosten', 'festival-kosten'],
  },
  paare: {
    question: ['Wie teilen wir unsere Ausgaben 50/50?', 'How do we split expenses 50/50 as a couple?'],
    answer: [
      'Wenn ihr alle Kosten halbiert, zahlt die Person mit den geringeren Auslagen die halbe Differenz. Lou hat 57,60 € für den Einkauf bezahlt, Alex 34 € fürs Abendessen. Von 91,60 € trägt jeder 45,80 €. Alex gibt Lou 11,80 €. Euer Einkommen spielt bei dieser Aufteilung keine Rolle.',
      'If you share everything equally, the person who spent less pays half the difference. Lou paid €57.60 for groceries and Alex paid €34 for dinner. Each owes half of €91.60, or €45.80. Alex sends Lou €11.80. This calculation gives both partners an equal share regardless of income.',
    ],
    followUp: {
      question: ['Wie behandle ich einen privaten Einkauf?', 'How do I handle a personal purchase?'],
      answer: [
        'Hat Lou etwas für Alex mitbezahlt, trage es getrennt ein. Wähle Lou unter „Bezahlt von“ und nur Alex unter „Für“. So übernimmt Alex den ganzen Betrag für diesen Artikel.',
        'If Lou bought something just for Alex, enter it separately. Choose Lou under “Paid by” and only Alex under “For”. Alex then covers the full cost of that item.',
      ],
    },
    related: ['einkauf-teilen', 'miete', 'reisen'],
  },
  wg: {
    question: ['Wie teilen wir WG-Kosten, wenn nur zwei Kaffee trinken?', 'How do we split bills when only two flatmates drink coffee?'],
    answer: [
      'Wähle beim Kaffee nur die beiden aus, die ihn trinken. Im Beispiel teilen drei Mitbewohner 93 € Strom und 12 € Waschmittel. Das sind je 35 €. Liv und Ada teilen sich zusätzlich den Kaffee für 18 €. Sie zahlen je 44 €, Ben bleibt bei 35 €.',
      'Select just the coffee drinkers for that item. Three flatmates share €93 for electricity and €12 for detergent, or €35 each. Liv and Ada also split €18 of coffee. Their shares come to €44 each, while Ben’s stays at €35.',
    ],
    followUp: {
      question: ['Wer bekommt im Beispiel Geld zurück?', 'Who gets paid back in this example?'],
      answer: [
        'Ben hat die Stromrechnung von 93 € bezahlt. Nach Abzug seines Anteils von 35 € bekommt er 58 € zurück. Liv gibt ihm 26 € und Ada 32 €.',
        'Ben paid the €93 electricity bill. Subtract his €35 share and he gets €58 back. Liv sends him €26 and Ada sends him €32.',
      ],
    },
    related: ['einkauf-teilen', 'miete', 'nebenkosten-wg', 'umzugskosten', 'lieferdienst', 'grillabend'],
  },
  restaurant: {
    question: ['Wie teilen wir die Rechnung, wenn nur vier von sechs Wein trinken?', 'How do we split the bill if only four of us had wine?'],
    answer: [
      'Wähle beim Wein nur die vier Gäste aus, die mitgetrunken haben. Bei 49,50 € zahlen zwei davon je 12,38 € und zwei je 12,37 €. Die anderen beiden zahlen für den Wein nichts. Die Vorspeise für alle sechs trägst du als eigenen Posten ein.',
      'Select only the four guests who had wine. A €49.50 bottle costs two of them €12.38 each and the other two €12.37 each. The two guests who skipped the wine pay nothing for it. Enter the starter shared by all six as a separate item.',
    ],
    followUp: {
      question: ['Wie verteilt Equa das Trinkgeld?', 'How does Equa divide the tip?'],
      answer: [
        'Jeder trägt denselben Prozentsatz auf den eigenen Anteil. Bei 196,80 € und 10 % Trinkgeld kommen 19,68 € dazu. Die Rechnung ergibt 216,48 €. Im Rechner legt die Person, die den ersten Posten bezahlt hat, das Trinkgeld aus.',
        'Everyone tips at the same rate on their own share. A 10% tip on €196.80 adds €19.68, bringing the bill to €216.48. The calculator counts the tip as paid by the person who covered the first item.',
      ],
    },
    related: ['brunch', 'geburtstag', 'lieferdienst', 'grillabend', 'taxi-teilen', 'rechner'],
  },
  miete: {
    question: ['Wie berechne ich die WG-Miete nach Zimmergröße?', 'How do I split rent by bedroom size?'],
    answer: [
      'Teile die Gemeinschaftsfläche durch die Zahl der Bewohner und addiere deinen Anteil zu deiner Zimmerfläche. Teile diese Fläche durch die Gesamtfläche und multipliziere das Ergebnis mit der Kaltmiete. Die Nebenkosten verteilt der Rechner zu gleichen Teilen auf alle.',
      'Add an equal share of the common areas to your bedroom size. Divide that figure by the total floor area and multiply by the monthly rent before bills. The calculator then splits utilities equally among all flatmates.',
    ],
    followUp: {
      question: ['Was kostet das 18-m²-Zimmer im Beispiel?', 'How much is the 18 m² room in this example?'],
      answer: [
        'Die Zimmer haben 14, 18 und 22 m². Mit 20 m² Gemeinschaftsfläche sind es 74 m². Bei 1.480 € Kaltmiete kostet jeder Quadratmeter 20 €. Ben zahlt 360 € fürs Zimmer, 133,33 € für die Gemeinschaftsfläche und 70 € Nebenkosten, also 563,33 €.',
        'The bedrooms measure 14, 18 and 22 m². With 20 m² of shared space, that makes 74 m². At €1,480 a month, each square metre costs €20. Ben pays €360 for his room, €133.33 for shared space and €70 for utilities, or €563.33 in total.',
      ],
    },
    related: ['wg', 'nebenkosten-wg', 'umzugskosten'],
  },
}
