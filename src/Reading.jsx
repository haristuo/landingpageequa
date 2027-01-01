import { Fragment } from 'react'
import { useLang } from './LanguageContext'
import { publicationDate, sources } from './library'
import { pages } from './pages'

export function Reading({ item }) {
  const { root, lang } = useLang()
  const de = lang === 'de'
  const l = Number(!de)
  const target = item.related[0]
  return (
    <article className="reading">
      <h2>{item.question[l]}</h2>
      <p>{item.answer[l]}</p>
      {item.sections.map(({ heading, copy }) => (
        <Fragment key={heading[0]}>
          <h2>{heading[l]}</h2>
          <p>{copy[l]}</p>
        </Fragment>
      ))}
      <details>
        <summary>{item.followUp.question[l]}</summary>
        <p>{item.followUp.answer[l]}</p>
      </details>
      <p>
        <a href={root + target + '/'}>{pages[target][0][l]} ↗</a>
      </p>
      {target === 'kosten-nach-einkommen' && (
        <p>
          <a href={root + 'presse/#einkommen'}>
            {de ? 'Grafik und 25 Mietbeispiele zum Download' : 'Download the chart and 25 rent examples'}
          </a>
        </p>
      )}
      {target === 'personennaechte' && (
        <p>
          <a href={root + 'presse/#material'}>
            {de ? 'Grafik und 126 Beispielrechnungen zum Download' : 'Download the chart and 126 worked examples'}
          </a>
        </p>
      )}
      {item.sources && (
        <p>
          {de ? 'Angaben der Anbieter bei ' : 'Provider information from '}
          {item.sources.map((key, i) => {
            const [label, url, english] = sources[key]
            return (
              <Fragment key={key}>
                {i > 0 ? ' · ' : ''}
                <a href={de ? url : english || url}>{label}</a>
              </Fragment>
            )
          })}
        </p>
      )}
      <small>
        <a href={root + 'ueber-uns/'}>Equa</a> ·{' '}
        {item.sources
          ? de
            ? 'Geprüft am '
            : 'Checked on '
          : de
            ? 'Veröffentlicht am '
            : 'Published on '}
        <time dateTime={publicationDate}>{de ? '22. Dezember 2026' : '22 December 2026'}</time>
      </small>
    </article>
  )
}
