# [Equa](https://useequa.com/) · Split. Pay. Done.

**Deutsch** · Equa hilft Freunden, Paaren und WGs, gemeinsame Ausgaben zu teilen. Die [29 kostenlosen Rechner](https://useequa.com/equa-split/) funktionieren ohne Anmeldung im Browser. Trage ein, wer gezahlt hat und wer beteiligt war. Die Abrechnung lässt sich als Text teilen. Geld überweist ihr selbst.

**English** · Equa helps friends, couples and flatmates split expenses. Choose from [29 free web calculators](https://useequa.com/en/equa-split/), enter who paid and who shared each cost, then send the result as text. No account is needed. You handle the payments.

| Deutsch | English |
| --- | --- |
| [Wer schuldet wem wie viel?](https://useequa.com/rechner/) | [Who owes whom?](https://useequa.com/en/rechner/) |
| [Rechnung nach Bestellung teilen](https://useequa.com/restaurant/) | [Split a restaurant bill by item](https://useequa.com/en/restaurant/) |
| [Miete nach Zimmergröße aufteilen](https://useequa.com/miete/) | [Calculate rent by room size](https://useequa.com/en/miete/) |
| [Ferienhaus bei später Anreise](https://useequa.com/ferienhaus-aufteilen/) | [Split a rental when someone arrives late](https://useequa.com/en/ferienhaus-aufteilen/) |
| [Presse und Beispieldaten](https://useequa.com/presse/) | [Press kit and example data](https://useequa.com/en/presse/) |

## Warum 60 € oder 72 €? / Why €60 or €72?

Zwei Nächte kosten je 180 €. Zwei Gäste bleiben beide Nächte, einer nur die zweite. Nach Belegung bezahlt der dritte Gast 180 € ÷ 3 = 60 €. Bei einem einheitlichen Preis pro Personennacht bezahlt er 360 € ÷ 5 = 72 €.

Two nights cost €180 each. Two people stay both nights and a third joins for one. Splitting each night among those present gives the late guest a €60 share. Dividing the full price across five guest nights gives that guest a €72 share.

The [reproducible examples](scripts/rental-cases.mjs) cover 126 combinations of group size, stay length and arrival day. They use modelled expenses, with no customer or booking data.

## Miete nach Einkommen / Rent by income

Bei 1.500 € Miete zahlen zwei Personen je 750 € oder bei einem Einkommensverhältnis von 60 zu 40 jeweils 900 € und 600 €. Bei monatlich 2.400 € und 1.600 € netto geben beide im zweiten Fall 37,5 % für die Miete aus. [Rechner](https://useequa.com/kosten-nach-einkommen/) · [Grafik und 25 Modellrechnungen](https://useequa.com/presse/#einkommen)

Two people sharing €1,500 rent pay €750 each or €900 and €600 on a 60/40 income split. With monthly take-home pay of €2,400 and €1,600, the second method puts both rent shares at 37.5% of individual income. [Calculator](https://useequa.com/en/kosten-nach-einkommen/) · [Chart and 25 model calculations](https://useequa.com/en/presse/#einkommen)

The [rent examples](scripts/income-cases.mjs) use hypothetical amounts. Run `node --test scripts/income-cases.test.mjs` to compare each row with the calculator.

## Development

This repository contains the React and Vite website. Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Read [the style guide](STYLEGUIDE.md) before changing the interface. Check both languages before publishing.

```sh
npm run lint
npm test
npm run build
npm run preview
```

The build prerenders German and English HTML and generates three sitemaps and four CSV files. [Automated checks](scripts/check-pages.mjs) validate localized links, metadata and visible answers. Private account and invitation paths stay out of the public sitemaps.

[LinkedIn](https://www.linkedin.com/company/equaappsplitpaydone/) · [Instagram](https://www.instagram.com/use.equa/) · [Contact](mailto:info@useequa.com)
