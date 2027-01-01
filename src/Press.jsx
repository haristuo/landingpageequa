import { useLang } from './LanguageContext'
import { origin, preview } from './lib/seo'

export function Press() {
  const { root, lang } = useLang()
  const t = (de, en) => (lang === 'de' ? de : en)
  const income = preview(lang, 'kosten-nach-einkommen')
  const chart = preview(lang, 'ferienhaus-aufteilen')
  return (
    <article className="reading">
      <h2>{t('Was ist Equa?', 'What is Equa?')}</h2>
      <p>
        {t(
          'Equa hilft Freunden, Paaren und WGs, gemeinsame Ausgaben zu teilen. Die 29 kostenlosen Webrechner funktionieren auf Deutsch und Englisch ohne Anmeldung. Sie berechnen, wer wem wie viel schuldet. Die Gruppe überweist das Geld selbst.',
          'Equa helps friends, couples and flatmates split expenses. Its 29 free web calculators work in English and German without an account. They work out who owes whom. The group handles the payments.',
        )}
      </p>
      <p>
        <a href={root + 'equa-split/'}>
          {t('Alle Rechner und Ratgeber', 'All calculators and guides')}
        </a>
        {' · '}
        <a href={root + 'ueber-uns/'}>{t('Über Equa', 'About Equa')}</a>
      </p>

      <h2 id="material">{t('Eine Nacht, zwei Preise', 'One night, two prices')}</h2>
      <p>
        {t(
          'Ein Ferienhaus kostet 180 € pro Nacht. Zwei Freunde bleiben das ganze Wochenende, der dritte Gast nur die zweite Nacht. Teilt die Gruppe jede Nacht unter den anwesenden Gästen, zahlt der dritte Gast 60 €. Teilt sie 360 € durch fünf Personennächte, zahlt er 72 €. Beide Rechnungen gehen auf.',
          'A holiday rental costs €180 a night. Two friends stay both nights and a third joins for the second night. Splitting each night among those present costs the late arrival €60. Dividing the €360 total by five guest nights costs that same guest €72. Both methods cover the full bill.',
        )}
      </p>
      <figure>
        <img src={chart.image} alt={chart.alt} loading="lazy" width="1200" height="630" />
        <figcaption>
          <a href={chart.image} download>
            {t('Grafik herunterladen', 'Download chart')} (PNG)
          </a>
          {' · '}
          <a href={root + 'ferienhaus-aufteilen/'}>
            {t('Beide Rechenwege', 'Compare both methods')}
          </a>
        </figcaption>
      </figure>

      <h2>{t('126 Rechenbeispiele zum Nachprüfen', '126 examples you can check')}</h2>
      <p>
        {t(
          'Der größte Unterschied in dieser Tabelle beträgt 42,35 €. Zwei Personen bleiben sieben Nächte, die dritte bleibt drei. Bei 1.260 € Gesamtpreis zahlt der dritte Gast nach Belegung 180 €. Nach Personennächten sind es 222,35 €. Die Tabelle enthält ausschließlich Modellrechnungen. Es wurden weder Buchungen noch Nutzerdaten ausgewertet.',
          'The largest difference in this table is €42.35. Two guests stay seven nights and the third stays three. For a €1,260 rental, the third guest pays €180 by nightly occupancy or €222.35 by guest nights. These are calculated examples. No bookings or customer data were used.',
        )}
      </p>
      <p>
        <a href={origin + '/media/ferienhaus-' + lang + '.csv'} download>
          {t('Alle 126 Beispiele als CSV herunterladen', 'Download all 126 examples as CSV')}
        </a>
      </p>
      <details>
        <summary>{t('Wie wurde gerechnet?', 'How were the examples calculated?')}</summary>
        <p>
          {t(
            'Wir kombinieren drei bis acht Gäste mit zwei bis sieben Nächten und jedem möglichen späteren Anreisetag eines Gasts. Alle reisen zusammen ab. Jede Nacht kostet 180 €, ohne Nebenkosten. Der später anreisende Gast steht am Ende der Liste.',
            'We combine groups of three to eight with stays of two to seven nights and every possible late arrival date for one guest. Everyone leaves together. Each night costs €180 without extra fees. The late arrival comes last in the list.',
          )}
        </p>
        <p>
          {t(
            'Bei der ersten Methode wird jede Nacht einzeln auf die anwesenden Gäste verteilt. Bei der zweiten wird der Gesamtpreis im Verhältnis der Übernachtungen aufgeteilt. Die Differenz ist der zweite Anteil minus dem ersten. Restcent gehen zuerst an die größten Nachkommareste, bei Gleichstand nach Reihenfolge der Gäste.',
            'The first method divides each night separately among those present. The second divides the total in proportion to each guest’s nights. The difference is the second share minus the first. Spare cents go to the largest remainders, then in list order.',
          )}
        </p>
        <p>
          <a href={root + 'ferienhaus-kosten/'}>
            {t('Nach Belegung rechnen', 'Split by occupancy')}
          </a>
          {' · '}
          <a href={root + 'personennaechte/'}>
            {t('Nach Personennächten rechnen', 'Split by guest nights')}
          </a>
        </p>
      </details>

      <h2 id="einkommen">{t('1.500 € Miete. Wer zahlt wie viel?', '€1,500 in rent. Who pays what?')}</h2>
      <p>
        {t(
          'Liv verdient 2.400 € netto im Monat, Ben 1.600 €. Bei 50/50 zahlen beide 750 € Miete. Nach Einkommen zahlt Liv 900 € und Ben 600 €. So geben beide 37,5 % ihres Nettoeinkommens für die Miete aus.',
          'Liv takes home €2,400 a month and Ben €1,600. An equal rent split costs them €750 each. A split by income puts Liv’s share at €900 and Ben’s at €600. Both spend 37.5% of their take-home pay on rent.',
        )}
      </p>
      <figure>
        <img src={income.image} alt={income.alt} loading="lazy" width="1200" height="630" />
        <figcaption>
          <a href={income.image} download>{t('Grafik herunterladen', 'Download chart')} (PNG)</a>
          {' · '}
          <a href={root + 'kosten-nach-einkommen/'}>{t('Mit eigenen Zahlen rechnen', 'Try your own numbers')}</a>
        </figcaption>
      </figure>
      <p>
        {t(
          'Bei gleichbleibenden Beträgen zahlt Liv in zwölf Monaten 1.800 € mehr als bei 50/50 und Ben 1.800 € weniger. Die Gesamtmiete bleibt gleich. Alle 25 Beispiele sind Modellrechnungen ohne Nutzerdaten.',
          'Over 12 months with the same figures, Liv pays €1,800 more than under a 50/50 split and Ben pays €1,800 less. The total rent stays the same. All 25 examples use hypothetical figures and no customer data.',
        )}
      </p>
      <p>
        <a href={origin + '/media/einkommen-' + lang + '.csv'} download>
          {t('25 Mietbeispiele herunterladen', 'Download 25 rent examples')} (CSV)
        </a>
        {' · '}
        <a href={root + 'gemeinsame-kosten-paare/'}>{t('Drei Modelle im Vergleich', 'Compare three ways to split bills')}</a>
      </p>
      <details>
        <summary>{t('Wie entstehen die 25 Beispiele?', 'How are the 25 examples calculated?')}</summary>
        <p>
          {t(
            'Bei zusammen 4.000 € netto im Monat verdient Person A zwischen 50 % und 70 % in Schritten von fünf Prozentpunkten. Person B verdient den Rest. Für jede der fünf Aufteilungen steigt die Monatsmiete in 300-€-Schritten von 900 € auf 2.100 €.',
            'Person A earns 50%, 55%, 60%, 65% or 70% of the combined €4,000 monthly take-home pay. Person B earns the rest. For each income split, monthly rent runs from €900 to €2,100 in €300 steps.',
          )}
        </p>
        <p>
          {t(
            'Multipliziere die Miete mit dem Einkommensanteil einer Person und ziehe die halbe Miete ab. Das ergibt die monatliche Differenz zu 50/50. Für die Jahresdifferenz multiplizierst du sie mit zwölf.',
            'Multiply rent by each person’s share of income, then subtract half the rent. The result is the monthly change from a 50/50 split. Multiply it by 12 for the annual change.',
          )}
        </p>
      </details>
      <p>
        {t('Quelle', 'Source')}{' · '}
        <a href={root + 'presse/#einkommen'}>{t('Equa, Miete nach Einkommen', 'Equa, rent by income')}</a>
        {' · '}
        <time dateTime="2027-01-01">{t('1. Januar 2027', '1 January 2027')}</time>
      </p>

      <h2>{t('Logo und weitere Grafiken', 'Logo and additional graphics')}</h2>
      <p>
        <a href={origin + '/media/equa.png'} download>
          {t('Schwarze Wortmarke', 'Black wordmark')} (PNG)
        </a>
      </p>
      <p>
        <a href={preview(lang, '').image} download>
          {t('Equa im Überblick', 'Equa at a glance')} (PNG)
        </a>
      </p>
      <p>
        <a href={preview(lang, 'miete').image} download>
          {t('WG-Miete nach Zimmergröße', 'Rent by room size')} (PNG)
        </a>
        {' · '}
        <a href={root + 'miete/'}>{t('Zum Mietrechner', 'Rent calculator')}</a>
      </p>
      <p>
        {t('Quellenangabe für das Ferienhausbeispiel', 'Suggested source for the rental example')}
        {' · '}
        <a href={root + 'ferienhaus-aufteilen/'}>
          {t('Equa, Ferienhaus fair teilen', 'Equa, splitting a rental fairly')}
        </a>
        {' · '}
        <time dateTime="2026-12-22">{t('22. Dezember 2026', '22 December 2026')}</time>
      </p>
      <h2>{t('Pressekontakt', 'Press contact')}</h2>
      <p>
        Equa · {t('München', 'Munich')} ·{' '}
        <a href="mailto:info@useequa.com">info@useequa.com</a>
      </p>
      <p>
        <a href="https://www.linkedin.com/company/equaappsplitpaydone/">LinkedIn</a>
        {' · '}
        <a href="https://www.instagram.com/use.equa/">Instagram</a>
      </p>
    </article>
  )
}
