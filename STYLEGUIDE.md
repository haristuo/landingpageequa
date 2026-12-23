# Equa · Styleguide für die Website

Equa hilft Freunden, gemeinsame Ausgaben zu teilen. Die Website soll sich wie der gemeinsame Ausflug anfühlen. Die Startseite zeigt den Moment, in dem das Teilen kompliziert wird. Die Neapel-Demo und der Gruppenchat zeigen feste Beispiele. Eigene Beträge und Namen lassen sich auf den Rechnerseiten eingeben.

## Was bleibt

- Der bestehende Einstieg mit dem Sprung ins Meer, „Split. Pay. Done.“ und der schwarzen Wortmarke ist die Referenz. Änderungen daran nur nach ausdrücklichem Wunsch.
- Das Gleichheitszeichen gehört zum Markenkern. Das aktuelle Logo bleibt schwarz auf Hell und weiß auf Dunkel. Freiraum mindestens eine halbe Buchstabenhöhe. Unter 76 px Breite nur das Signet verwenden.
- App Store und Google Play stehen im Titelbild und im Abschlussblock nebeneinander, optisch gleich hoch. Die Originaldateien liegen für Deutsch und Englisch in `public/app-store` und `public/google-play`. Vor dem Start steht „Bald verfügbar“ unter dem Paar. Oben führt es zu `#download`. Keine erfundenen Nutzungszahlen, Preise oder Bewertungen.

## Farben

| Anwendung | Farbe |
|---|---|
| Hintergrund, warmes Weiß | `#FAFAF6` |
| Haupttext und dunkle Buttons | `#141928` |
| Wichtigste Aktion auf dunklem Hintergrund | `#A4FFDC` mit dunkler Schrift |
| Ergebnisse im Rechner | `#DCF7ED` mit `#0A403B` |
| App-Vorschau | `#F1F5FA` |
| Gruppenchat | `#0757B9` |
| Aktive App-Funktion | `#075ABB` |
| Fließtext | `#4D5261` |
| Tastaturfokus | `#8657FC` |

Mint ist ein Akzent für Aktionen oder Ergebnisse. Fließtext bleibt kontrastreich. Die Farbvariablen stehen in `src/index.css`.

## Schrift und Bild

DM Sans für Navigation, Preise, Texte und Überschriften. Instrument Serif Italic für den wichtigen Teil einer großen Überschrift und für persönliche Grüße auf Fotos und Karten. Kurze Abschnittsbezeichnungen stehen in Versalien mit 0,11 em Laufweite und ohne Punkt davor. Fließtext braucht etwa 1,5 Zeilenhöhe.

Fotos zeigen gemeinsame Erlebnisse. Ein Foto pro großer Szene, ein eigener mobiler Ausschnitt, ruhige Fläche unter Text. Rückmeldungen aus dem Pilottest stehen als Originalzitate mit Namen und Rolle auf reinen Textkarten. Für Rechner und Vorschauen dienen mediterrane Reiseplakate als Illustrationen. Keine zusätzlichen Deko-Punkte, schwebenden 3D-Logos oder unverbundenen Farbverläufe.

## Startseite · Ein Jahr zu viert

Auf das unveränderte Titelbild folgen die eigenständige Handy-Demo „Ein Tag in Neapel“ mit Frühstück, Bootstour und Abendessen, das Kino, der passende Gruppenchat, das Quizduell, Stimmen aus dem Pilottest, Fragen und der Downloadbereich. Die untere rechte Ecke des Titelbilds bleibt frei. Die Jahreszeiten richten sich nach dem deutschen Kalender, auch bei einer Reise ins Ausland. Die Voreinstellung wechselt im März, Juni, September und Dezember. Die Demo lässt sich mit `/#features` verlinken, der passende Film mit `/?ort=koh-tao#kino`.

| Folge | Ort | Thema | Musik | Sticker |
|---|---|---|---|---|
| 01 | berlin | Herbst in der WG in Kreuzberg | E-Piano und Beat | Einkaufstüte |
| 02 | napoli | Sommer in der Trattoria | Bossa mit gezupften Saiten | Pizza |
| 03 | muenchen | Winter auf dem Christkindlmarkt | Glockenspiel im Dreivierteltakt | Punschtasse |
| 04 | koh-tao | Frühling auf der Insel | Marimba und Wellen | Longtailboot |

Die Reihenfolge der Filme entspricht der Quadrantenfolge in `src/assets/season-*.webp`. Die drei Neapel-Motive und Sticker kommen aus `src/assets/napoli-*.webp`. `src/seasons.js` enthält beide Sprachen für das Kino und den Gruppenchat. Das Handy behält die drei Rechnungen aus `src/napoli-day.js` unabhängig von der Filmauswahl. Die Antworten im Chat sind eigene Rechenbeispiele. Historische Erfahrungsberichte bleiben unverändert.

## Verhalten und Sprache

- Pro Abschnitt eine Hauptaktion. Direkte Verben wie „Eintragen“ oder „Betrag ändern“ verwenden.
- Deutsch und Englisch gemeinsam pflegen. Deutsch spricht die Leser mit „du“ an. Gemeinsam genutzte Inhalte gehören in `src/i18n.js`.
- Beträge intern in Cent aufteilen, Restcent nachvollziehbar darstellen und Währung je Sprache formatieren.
- Echte App-Screenshots und interaktive Beispiele klar unterscheiden. Die Anmeldung funktioniert auch bei mehrfacher Eintragung ohne Auskunft über andere Nutzer.
- Auf Mobilgeräten die Bedienelemente vor der Vorschau zeigen. Fokus sichtbar halten und reduzierte Bewegung respektieren.

## Vor Veröffentlichung

Bei 320, 390, 820 und 1280 px prüfen. Sprache wechseln, Rechner, Tastatur, App-Ansichten und Fehlerzustände testen. Keine echten Testadressen speichern. `npm run lint` und `npm run build` ausführen. Für neue öffentliche Seiten eigene Titel, Beschreibung, kanonische URL, direkt lesbaren HTML-Inhalt und Eintrag in der Sitemap ergänzen. Private Ergebnislinks aus dem Suchindex heraushalten.

Die Ortsschilder liegen in `public/filme/orte`. Unter `public/filme/` gehören pro Folge ein MP4 im Querformat (1080p), eine kleinere Fassung mit der Endung `-mobile.mp4` (720p), ein WebP-Vorschaubild und Untertitel als .de.vtt und .en.vtt zusammen. Das Kino lädt das Video erst nach dem Klick.

## Neue Motive und App-Start

- Für jede neue Geschichte eine eigene Szene gestalten. Ort, Personen und Gegenstände folgen dem Inhalt. Logo, Schrift, Farben und die freigegebene Adria-Aufnahme bleiben konstant.
- Blogmotive und Pro-Illustrationen liegen unter `public/journal`. Die vier Abschlussfotos unter `public/postcards` sind eigenständige Aufnahmen pro Ort. Die Linkvorschauen entstehen beim Build.
- Die bestätigten öffentlichen Store-URLs in `src/lib/stores.js` für Apple und Google getrennt setzen. Danach neu bauen und auf Deutsch und Englisch prüfen. Bis beide Links bereit sind, bleibt der Webrechner im Downloadbereich erreichbar.
- Das Equa Journal nutzt dieselbe Kopfzeile, Seitenbreite, Grundschrift und blaue Akzentschrift wie die übrigen Seiten. Die Lesespalte ist auf 780 px begrenzt. Die Übersicht kombiniert eine große Titelillustration mit kurzen Lesetipps und einem durchsuchbaren Archiv.
- Für einen neuen Beitrag in `src/blog.js` Datum, beide Sprachfassungen, Alt-Texte, Rechner und ggf. Anbieterquelle pflegen. Die Absätze und Rechentabellen gehören in `src/postBodies.js`. Die kleinen Vorschauen entstehen beim Build. Vergleiche am konkreten Beispiel erklären und auf aktuelle Originalquellen verweisen.

## Journal, Bon und Quiz
- Das Hauptmenü enthält Die App, Equa Pro und Blog. Die Links zum Quizduell, Gruppenchat und den Erfahrungen stehen im Footer der Startseite.
- Vergleichsbilder im Journal zeigen die zwei Logos und „vs.“ auf transparenter Fläche. Für die Linkvorschau sorgt eine neutrale Papierfläche auch im Dunkelmodus für lesbare Logos.
- Vergleiche nennen den geprüften Produktumfang, die Grenzen und den Stand. Mehrere Originalquellen in `sources` eintragen. Artikel und strukturierte Daten verwenden dieselben Links. Die Vergleichsbilder mit den offiziellen App-Symbolen und das Pokalmotiv lassen sich mit `node scripts/journal/covers.mjs` neu erzeugen.
- Die Pro-Demo ordnet jeden Bonposten genau einer Person zu. Ziehen und Antippen bleiben gleichwertig nutzbar. Änderungen am Beispiel auch im Scannerartikel nachziehen.
- Das Quiz auf der Website ist eine lokale Proberunde mit simulierter Gegnerin. Es ändert keine Salden. Die Regeln der App sind im App-Projekt unter `docs/QUIZ.md` dokumentiert.

## Datenschutzeinstellungen
- „Ablehnen“ und „Zulassen“ bleiben gleich groß und gleich gestaltet. Über das Regler-Symbol und den Footer sind die Einstellungen jederzeit erreichbar.
- Seitenbesuche und Rechnernutzung erst nach separater Freigabe oder „Zulassen“ zählen. Keine optionale Vorauswahl. Ein Widerruf im Footer wirkt sofort für beide Dienste.
- Nur die letzte Entscheidung gilt 180 Tage und ist lokal im Browser herunterladbar. Abgelaufene Einträge werden bei geöffneter Seite oder beim nächsten Besuch mit Einstellungsbereich entfernt. Bei geänderten Zwecken, Empfängern oder wesentlichen Textänderungen die Version in `src/lib/consent.js` erhöhen und beide Sprachfassungen der Datenschutzerklärung prüfen.
