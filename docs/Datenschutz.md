# Equa · Datenschutz im Betrieb

## Versionsnachweis für die Website

| Stand | Archiv | Auswahl |
| --- | --- | --- |
| v1 | `0fd1b8f`, src/components/Statistics.jsx, Produktion am 23.12.2026 um 21:45:52 UTC | Eine gemeinsame Auswahl für Besuche und Rechner |
| v2 | `485eecb`, src/i18n.js und src/components/Statistics.jsx, Produktion am 23.12.2026 um 21:54:32 UTC | Zwei getrennte Zwecke, zuletzt bis zu zehn lokale Entscheidungen |
| v3 | [Banner und Dialog auf Deutsch und Englisch](consent/v3.json), src/webPrivacy.js und src/components/Statistics.jsx | Anbieter, Gerätezugriff, mögliche US-Verarbeitung und Widerruf auf der ersten Ebene. Nur die letzte Wahl, 180 Tage. |

Die Zeitangaben bezeichnen den jeweiligen veröffentlichten Stand, nicht zwingend die erste Auslieferung der Version. Der [Verlauf der Produktionsdeployments](https://github.com/haristuo/landingpageequa/deployments/Production) verknüpft den Commit mit dem Zeitpunkt der erfolgreichen Freigabe. Die zugehörigen Komponenten, Texte und technischen Regeln sind im selben Git-Stand enthalten. Bei einer wesentlichen Änderung der Angaben oder Zwecke eine neue Textversion archivieren, die Altversion bewahren, die Migration ohne automatische Zustimmung testen und beide Sprachfassungen kontrollieren.

- Für Seitenbesuche prüft die Website vor dem Laden und vor dem Senden die Einwilligung für Vercel Web Analytics. Nur zugelassene öffentliche Pfade dürfen gezählt werden.
- Für die Rechner prüft die Website die separate Einwilligung vor dem Zählaufruf. Supabase bekommt als Nutzdaten Sprachcode, Rechnerkennung und Aktion. Technische Verbindungsdaten sind davon getrennt zu bewerten.
- Ablehnen und Zulassen sind gleich gewichtet. Widerruf am Seitenende oder zweckweise über den Dialog. Fehlt eine gültige Auswahl oder ist der Speicher blockiert, bleiben die Statistiken aus. Frühere Freigaben gelten nicht fort. Eine noch gültige v2-Ablehnung behält ihren Zeitstempel. Eine undatierte v1-Ablehnung läuft spätestens am 22.06.2027 um 00:00 UTC ab.
- Die Laufzeit von 180 Tagen ist eine Produktentscheidung. Die Prüfung vor dem Senden gilt auch bei pausierten Browser-Timern. Bereinigung im offenen Tab oder beim nächsten Laden einer Seite mit Einstellungen. Der lokale Export ist ein Beleg für die Person am Gerät. Das Archiv dokumentiert das Verfahren. Es enthält keine individuellen Entscheidungen und ersetzt keinen im Einzelfall nötigen Nachweis.

## Prüfprotokoll vom 24.12.2026

Prüfung mit `npm test`, `npm run lint` und `npm run build`. Der Build prüft unter anderem die Sprungmarken der Rechtstexte, die Sprachvarianten und die Ausnahmen von der Sitemap.

Lokale Chrome-Stichprobe mit 320, 390, 820 und 1280 Pixeln Breite bestanden. Geprüft wurden gleich große Aktionen, ausgeschaltete Optionen beim ersten Öffnen, Escape, Speichern, Export der letzten Entscheidung, Widerruf und Aufruf der Rechtstexte ohne Banner. Abgleich aller App-Abschnitte in DE und EN mit dem App-Quelltext und Kontrolle der Verweise von Gast-, Konto- und QR-Seite.

Netzwerkprüfung des Produktionsbuilds mit simulierter Produktionsadresse und abgefangenen Statistikaufrufen. Vor der Wahl, nach Ablehnung, bei gesperrtem Speicher und nach Widerruf im zweiten Tab keine optionalen Anfragen beobachtet. Bei Einzelwahl wurde nur der jeweilige Dienst angefragt. Bei gemeinsamer Freigabe wurden beide angefragt. Diese Prüfung erfasst keine Speicherung auf den Servern der Anbieter.

## Abgleich mit der App

Die führende Fassung liegt in [mobile/src/lib/privacy.json](https://github.com/haristuo/aulona/blob/817409e995f420c079081e10a2d02c6e24c6fee9/mobile/src/lib/privacy.json). Nach einer Änderung `node scripts/import-app-privacy.mjs /pfad/zur/app/mobile/src/lib/privacy.json` ausführen. Die Website hält den Kontakt getrennt. Bei veränderter Reihenfolge die Zuordnung der Sprungmarken in src/Legal.jsx und die Deep Links in den Store-Unterlagen prüfen.

## Offene Nachweise beim Betreiber

Keine Vertragsbestätigung durch den Quelltext. Je Dienst Vertragspartner, Rolle, Auftragsverarbeitung, Unterauftragnehmer, Regionen, Supportzugriffe, anwendbares Transferinstrument, Fristen und Löschläufe mit Datum in einer geschützten Vertragsablage belegen. Keine Verträge, Zugangsdaten oder personenbezogenen Protokolle ins Repository übernehmen.

| Bereich | Konkreter Abgleich |
| --- | --- |
| Vercel | [Vertrag](https://vercel.com/legal/dpa), Hosting- und Fehlerlogs, Analytics-Aufbewahrung und Berichtsfenster getrennt, [24-Stunden-Kennung](https://vercel.com/docs/analytics/privacy-policy), optionale Attribution |
| Supabase | [Vertrag](https://supabase.com/legal/customer-resources/data-processing-addendum), Projektregion, [Logfristen](https://supabase.com/docs/guides/observability/logs), Sicherungen, Ablauf und Sperrung der Gastlinks, Bereinigung unbestätigter Adressen und Versandaufträge |
| Brevo und united-domains | Versand- und Postfachregeln, Empfängerlisten und tatsächliche Löschung, Öffnungs- und Klickmessung, getrennte Abmeldung und dokumentierte Einwilligungen |
| Mobile Dienste | Microsoft Azure, Sentry, Expo, Apple, Google und RevenueCat mit dem signierten Release, den SDK-Einstellungen, Store-Angaben, Push- und Diagnoseoptionen vergleichen |
| Gäste | Informationszeitpunkt bei indirekter Erhebung einschließlich Gästen ohne versendeten Link prüfen und dokumentieren. Eine Nachricht beim Teilen deckt nicht alle Fälle ab. |

Rechtliche Prüfgrundlagen sind die [DSGVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html) und die [Orientierungshilfe der Datenschutzkonferenz](https://www.datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf).
