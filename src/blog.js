export const categories = {
  blog: ['Alle Artikel', 'All articles'],
  'blog/tag/vergleiche': ['Vergleiche', 'Comparisons'],
  'blog/tag/updates': ['Updates', 'Updates'],
  'blog/tag/tips': ['Tipps', 'Tips'],
  'blog/tag/stories': ['Stories', 'Stories'],
}

const descriptions = [
  ['Reisekasse, WG und Alltag. Hier findest du Rechenbeispiele, App-Vergleiche und Neues von Equa.', 'Trips, flatmates and everyday bills. Explore real examples, app comparisons and news from Equa.'],
  ['Splitwise, Tricount und Kittysplit im Vergleich mit Equa. Was ist kostenlos, wer kann Einträge ändern und wie rechnet ihr in mehreren Währungen ab?', 'Compare Splitwise, Tricount and Kittysplit with Equa. Check free limits, shared editing and currency conversion before choosing a tool.'],
  ['Ein Blick in die App und die kostenlosen Rechner, die du heute schon ausprobieren kannst.', 'Take a look inside the app and explore the free calculators you can try today.'],
  ['Praktische Rechenbeispiele für gemeinsame Reisen, geteilte Rechnungen und den Alltag in der WG.', 'Practical examples for shared trips, restaurant bills and life with flatmates.'],
  ['Vom Abendessen in Neapel bis zum Tassenpfand in München. Kleine Geschichten über Geld unter Freunden.', 'From dinner in Naples to a mug deposit in Munich. Short stories about money between friends.'],
]

export const posts = [
  {
    slug: 'quizduell', tag: 'updates', image: '/journal/quizduell.webp', link: 'pro',
    title: ['Vier Fragen um einen Kaffee. Das Equa-Quizduell', 'Four questions for a coffee. Meet the Equa quiz'],
    intro: ['Du schuldest Mia 4 € für Kaffee und forderst sie heraus. Spiel eine Proberunde und sieh, wann dein Anteil erlassen wird.', 'You owe Mia €4 for coffee. Try a practice quiz and see when she picks up the tab and when you still owe her.'],
    alt: ['Goldener Quizpokal vor blauen Strahlen und Konfetti', 'Gold quiz trophy against blue rays and confetti'],
  },
  {
    slug: 'tricount-roadtrip', tag: 'vergleiche', image: '/journal/tricount-equa.webp',
    title: ['Tricount vs. Equa auf Reisen mit Fremdwährungen', 'Tricount vs Equa for a trip across currencies'],
    intro: ['Eine Tankquittung in Franken, eine Maut in Euro und ein Mitfahrer, der früher aussteigt. Was übernimmt Tricount, was musst du in Equa selbst rechnen?', 'A fuel receipt in francs, a toll in euros and a passenger who leaves early. Which parts can Tricount handle for you, and what does Equa need?'],
    alt: ['Die Logos von Tricount und Equa im Vergleich', 'Tricount and Equa logos side by side'],
    link: 'spritkosten-teilen', more: 'tricount-alternative', sources: [
      ['https://www.tricount.com/features/multi-currency-support', 'Tricount · Währungsumrechnung', 'Tricount · Currency conversion'],
      ['https://help.tricount.com/en/articles/tricount-faqs', 'Tricount · Gruppen und Ausgleich', 'Tricount · Collaboration and balances'],
      ['https://www.tricount.com/', 'Tricount · Kosten', 'Tricount · Pricing'],
    ],
  },
  {
    slug: 'splitwise-wg-auszug', tag: 'vergleiche', image: '/journal/splitwise-equa.webp',
    title: ['Splitwise oder Equa beim WG-Auszug?', 'Splitwise vs Equa when a flatmate moves out'],
    intro: ['Lohnt sich Splitwise Pro für die WG? Wir vergleichen wiederkehrende Kosten, Belegscan und die letzte Stromrechnung mit dem kostenlosen Equa-Webrechner.', 'Does your flat need Splitwise Pro? Compare recurring bills, receipt scanning and the final electricity payment with Equa’s free web calculator.'],
    alt: ['Die Logos von Splitwise und Equa im Vergleich', 'Splitwise and Equa logos side by side'],
    link: 'nebenkosten-wg', more: 'splitwise-alternative', sources: [
      ['https://www.splitwise.com/', 'Splitwise · Basisfunktionen', 'Splitwise · Core features'],
      ['https://www.splitwise.com/pro', 'Splitwise Pro · Funktionsumfang', 'Splitwise Pro · Features'],
      ['https://apps.apple.com/de/app/splitwise/id458023433', 'App Store Deutschland · In-App-Käufe', 'German App Store · In-app purchases'],
    ],
  },
  {
    slug: 'taxi-mehrere-stopps', tag: 'tips', image: '/journal/nachtfahrt.webp',
    title: ['Taxikosten bei mehreren Stopps richtig teilen', 'How to split a taxi fare with several stops'],
    intro: ['Beim ersten Ausstieg stehen 21\u00a0€ auf dem Taxameter, am Ziel 44\u00a0€. So nutzt ihr die Zwischenstände und rechnet auch einen Umweg fair ab.', 'The meter reads €21 at the first stop and €44 at the last. Turn the readings into individual fares and account for a detour.'],
    alt: ['Ein Berliner Taxi im Regen bei Nacht', 'A Berlin taxi in the rain at night'],
    link: 'taxi-teilen', more: 'trinkgeldrechner',
  },
  {
    slug: 'kittysplit-festival', tag: 'vergleiche', image: '/journal/kittysplit-equa.webp',
    title: ['Kittysplit vs. Equa fürs Festival mit zehn Personen', 'Kittysplit vs Equa for a festival group of ten'],
    intro: ['Bei Kittysplit ändert die zehnte Person den Tarif. Welche Funktionen kosten extra und wer darf die Liste bearbeiten?', 'A tenth friend changes which Kittysplit plan you need. See what costs extra, who can edit the list and how to handle a late receipt.'],
    alt: ['Die Logos von Kittysplit und Equa im Vergleich', 'Kittysplit and Equa logos side by side'],
    link: 'festival-kosten', more: 'kittysplit-alternative', sources: [
      ['https://www.kittysplit.com/en/pricing', 'Kittysplit · Tarife und Gruppengrößen', 'Kittysplit · Pricing and group limits'],
      ['https://www.kittysplit.com/en/help', 'Kittysplit · Zugriff und Verteilung', 'Kittysplit · Access and split options'],
    ],
  },
  {
    slug: 'miete-50-50-oder-60-40', tag: 'tips', image: '/journal/zwei-tassen.webp',
    title: ['Miete als Paar teilen – was bleibt bei 50/50 und 60/40?', 'Rent as a couple. What’s left after a 50/50 or 60/40 split?'],
    intro: ['Bei 1.200\u00a0€ Warmmiete verändert die Aufteilung das Monatsbudget um 120\u00a0€ pro Person. Vergleicht drei Varianten, auch mit eigenem Arbeitszimmer.', 'How you divide €1,200 in rent shifts each monthly budget by €120. Compare three options, including one for a private office.'],
    alt: ['Zwei Espressotassen und ein Wohnungsschlüssel auf einem gelben Tisch', 'Two espressos and a house key on a yellow table'],
    link: 'kosten-nach-einkommen', more: 'gemeinsame-kosten-paare',
  },
  {
    slug: 'belegscanner', tag: 'updates', image: '/journal/receipt.webp', link: 'pro', more: 'einkauf-teilen',
    alt: ['Einkaufsbon mit sieben Posten und einer Summe von 32,80\u00a0€', 'Grocery receipt with seven items totalling €32.80'],
    title: ['Vom Kassenbon zur Abrechnung mit Drag & Drop', 'From receipt to repayment with drag and drop'],
    intro: ['Sieben Artikel, vier Personen, ein Bon über 32,80\u00a0€. Zieh die Artikel in der Equa-Pro-Demo zu den Personen und prüfe, was Mia zurückbekommt.', 'Seven items, four flatmates and a €32.80 receipt. Drag each item onto a person in the Equa Pro demo and check how much Mia gets back.'],
  },
  {
    slug: 'reisekasse', tag: 'tips', image: '/journal/reisekasse.webp', link: 'reisekasse',
    alt: ['Motorboot in einer türkisblauen Bucht', 'Motorboat in a turquoise bay'],
    title: ['Reisekasse abrechnen, wenn jemand mit Karte zahlt', 'Settling a travel fund when someone pays by card'],
    intro: ['Vier Freunde zahlen je 50\u00a0€ ein. Mia bezahlt die Bootstour mit Karte. Ein Kassenbuch zeigt, wie ihr Auslagen erstattet und den Rest verteilt.', 'Four friends put in €50 each. Then Mia pays for a boat by card. Follow the cash from the first deposit to the final refund.'],
  },
  {
    slug: 'wer-hatte-den-wein', tag: 'stories', image: '/journal/wein.webp', link: 'restaurant',
    alt: ['Drei Weingläser und ein Wasser am Golf von Neapel', 'Three glasses of wine and a water by the Bay of Naples'],
    title: ['„Ich hatte nur Wasser.“ Ein Abend in Neapel', '“I only had water.” A night in Naples'],
    intro: ['Vier Pizzen, eine Flasche Wein und ein Satz, den Leo beinahe für sich behalten hätte. Was sich auf einer Rechnung über 66\u00a0€ hinter „durch vier“ verbirgt.', 'Four pizzas, a bottle of wine and a sentence Leo almost kept to himself. What splitting a €66 bill four ways would have cost him.'],
  },
  {
    slug: 'gruppenrechner', tag: 'updates', image: '/journal/gruppenrechner.webp', link: 'rechner',
    alt: ['Drei Hände legen Münzen auf einen Teller', 'Three hands placing coins on a saucer'],
    title: ['Warum du Geld an jemanden überweist, der nie für dich bezahlt hat', 'Why pay someone who never covered your bill?'],
    intro: ['Du warst gar nicht im Taxi. Trotzdem sollst du die Person bezahlen, die es gerufen hat. So entstehen die Vorschläge im Equa-Gruppenrechner.', 'You never rode in the taxi. Why does Equa suggest paying the friend who booked it? Follow two expenses through the group calculator.'],
  },
  {
    slug: 'tassenpfand', tag: 'stories', image: '/journal/tassenpfand.webp', link: 'pfand-rechner',
    alt: ['Blaue Tasse vor der Münchner Frauenkirche', 'Blue mug in front of Munich’s cathedral'],
    title: ['Tassenpfand auf dem Weihnachtsmarkt. Wem gehören die 9\u00a0€?', 'Christmas market deposits. Who keeps the €9 refund?'],
    intro: ['Mia bezahlt vier Tassen, Leo gibt drei zurück. Das Rückgeld landet in der falschen Jackentasche. Eine Spurensuche am Münchner Christkindlmarkt.', 'Mia pays four deposits. Leo returns three mugs. The refund ends up in the wrong pocket at Munich’s Christmas market.'],
  },
  {
    slug: 'spaeter-anreisen', tag: 'tips', image: '/journal/spaeter.webp', link: 'ferienhaus-kosten',
    alt: ['Gepäck am Eingang zum Ferienhaus', 'Suitcase outside a holiday home'],
    title: ['Ferienhaus später beziehen – wie viel zahlt der letzte Gast?', 'Holiday rentals by occupied night or guest night?'],
    intro: ['Eine Person reist später an. Für dieselben zwei Nächte zahlt sie je nach Regel 80 oder 90\u00a0€. An einem teuren Freitag wird der Unterschied noch größer.', 'A late arrival can owe €80 or €90 for the very same two nights. A Friday peak rate makes the difference even bigger.'],
  },
  {
    slug: 'wg-einkaufszettel', tag: 'tips', image: '/journal/einkauf.webp', link: 'einkauf-teilen',
    alt: ['Einkaufstasche in der WG-Küche', 'Grocery bag in a shared kitchen'],
    title: ['WG-Einkauf teilen, wenn nur manche Kaffee trinken', 'Splitting groceries when only two flatmates drink coffee'],
    intro: ['Ein Bon mit 13 Artikeln lässt sich in vier Zeilen abrechnen. So trennt ihr private Wünsche, gemeinsame Vorräte und den Kaffee für zwei.', 'A receipt with 13 items needs just four entries. Separate personal requests, shared supplies and coffee for two.'],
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
