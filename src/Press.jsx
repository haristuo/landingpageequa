import { useLang } from './LanguageContext'
import { origin, preview } from './lib/seo'

export function Press() {
  const { root, lang } = useLang()
  const t = (de, en) => (lang === 'de' ? de : en)
  const chart = preview(lang, 'ferienhaus-aufteilen')
  return (
    <article className="reading">
      <h2>{t('Was ist Equa?', 'What is Equa?')}</h2>
      <p>
        {t(
          'Equa hilft Freunden, Paaren und WGs, gemeinsame Ausgaben zu teilen. Die 29 kostenlosen Webrechner funktionieren auf Deutsch und Englisch ohne Anmeldung. Sie berechnen, wer wem wie viel schuldet. Die Gruppe überweist das Geld selbst. Haris Turko entwickelt Equa in München.',
          'Equa helps friends, couples and flatmates split expenses. Its 29 free web calculators work in English and German without an account. They work out who owes whom. The group handles the payments. Haris Turko is building Equa in Munich.',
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
        Haris Turko · {t('München', 'Munich')} ·{' '}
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
