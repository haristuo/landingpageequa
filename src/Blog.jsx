import { QuizDemo } from './QuizDemo'
import { useState } from 'react'
import { ArrowUpRight, Search, ArrowRight, ChevronRight, ScanLine, ReceiptText } from 'lucide-react'
import { useLang } from './LanguageContext'
import { blogPages, categories, posts } from './blog'
import { postBodies } from './postBodies'
import { pages } from './pages'
import './blog.css'

function Cover({ post, l, eager }) {
  const scan = post.slug === 'belegscanner'
  return (
    <div className={'story-cover story-' + post.slug + (post.sources ? ' story-logos' : '')} aria-hidden={eager ? undefined : true}>
      {scan && (
        <b>
          {l ? 'Receipt' : 'Beleg'}
          <br />
          <span>{l ? 'scanner' : 'scannen'}</span>
        </b>
      )}
      <div className="story-picture">
        {scan && (
          <strong>
            <ScanLine />
            {l ? 'Scan receipt' : 'Bon scannen'}
          </strong>
        )}
        <img
          src={eager ? post.image : '/responsive/story-' + post.slug + '.webp'}
          alt={eager ? post.alt[l] : ''}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      {scan && (
        <div className="story-total">
          <ReceiptText />
          {l ? 'Total' : 'Summe'}
          <b>{l ? '€32.80' : '32,80 €'}</b>
        </div>
      )}
    </div>
  )
}

function Story({ post, l, root, feature = false }) {
  return (
    <a
      className={
        feature
          ? 'journal-feature' + (post.sources || post.slug === 'quizduell' ? ' journal-poster' : '')
          : 'journal-row'
      }
      href={root + post.id + '/'}
    >
      <Cover post={post} l={l} eager={feature} />
      <div>
        <span className="journal-label">{categories[post.category][l]}</span>
        <h2>{post.title[l]}</h2>
      </div>
      {feature && (
        <span className="journal-arrow">
          <ArrowUpRight aria-hidden="true" />
        </span>
      )}
    </a>
  )
}

function Comparison({ rows }) {
  const [[rival, equa], ...criteria] = rows
  return (
    <dl className="journal-comparison">
      {criteria.map(([criterion, left, right]) => (
        <div key={criterion}>
          <dt>{criterion}</dt>
          <dd>
            <b>{rival}</b>
            {left}
          </dd>
          <dd>
            <b>{equa}</b>
            {right}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Table({ rows }) {
  const [head, ...data] = rows
  return (
    <table>
      <thead>
        <tr>
          {head.map((cell) => (
            <th scope="col" key={cell}>
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(([name, ...values]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {values.map((cell, i) => (
              <td key={i}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Article({ post, l, root }) {
  const peers = posts.filter((p) => p.category === post.category)
  const next = peers[(peers.indexOf(post) + 1) % peers.length]
  const date = new Intl.DateTimeFormat(l ? 'en-GB' : 'de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(post.published))
  return (
    <article className="journal-article">
      <header>
        <nav aria-label={l ? 'Breadcrumb' : 'Seitenpfad'}>
          <a href={root}>Equa</a>
          <ChevronRight size={16} />
          <a href={root + 'blog/'}>Blog</a>
          <ChevronRight size={16} />
          <a href={root + post.category + '/'}>{categories[post.category][l]}</a>
        </nav>
        <h1>{post.title[l]}</h1>
        <p className="body">{post.intro[l]}</p>
        <div className="journal-author">
          <img width="30" height="30" src="/journal/app.webp" alt="" />
          {l ? 'Team Equa' : 'Equa-Team'} · <time dateTime={post.published}>{date}</time>
        </div>
      </header>
      <Cover post={post} l={l} eager />
      <div className="reading">
        {postBodies[post.id].map(([de, en, kind], index) => {
          const content = l ? en : de
          if (kind === 'quiz') return <QuizDemo article key={index} />
          if (kind === 'compare') return <Comparison rows={content} key={index} />
          if (kind === 'table') return <Table rows={content} key={index} />
          return kind ? <h2 key={index}>{content}</h2> : <p key={index}>{content}</p>
        })}
        {post.sources && (
          <section className="journal-source">
            <h2>{l ? 'Sources and scope' : 'Quellen und Stand'}</h2>
            <p>
              {l
                ? 'Team Equa compared provider documentation with our free web calculator on '
                : 'Das Equa-Team hat die Anbieterangaben mit unserem kostenlosen Webrechner verglichen. Stand vom '}
              {date}.{' '}
              {l
                ? 'Examples use illustrative amounts. Equa Pro previews are excluded.'
                : 'Die Beträge sind Rechenbeispiele. Funktionen der Pro-Vorschau sind ausgenommen.'}
            </p>
            {post.sources.map(([url, de, en]) => (
              <a key={url} href={url}>
                {l ? en : de} <ArrowUpRight size={15} />
              </a>
            ))}
          </section>
        )}
        <div className="journal-actions">
          <a className="pill dark" href={root + post.link + '/'}>
            {pages[post.link][0][l]} <ArrowRight size={19} />
          </a>
          {post.more && (
            <a href={root + post.more + '/'}>
              {pages[post.more][0][l]} <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        {next && (
          <aside>
            <div className="journal-label">{l ? 'Read next' : 'Weiterlesen'}</div>
            <Story post={next} l={l} root={root} />
          </aside>
        )}
      </div>
    </article>
  )
}

function Index({ id, root, l }) {
  const [query, setQuery] = useState('')
  const section = posts.filter((p) => id === 'blog' || p.category === id)
  const words = query.trim().toLowerCase().split(/\s+/)
  const matches = section.filter((p) =>
    words.every((word) =>
      [p.title[l], p.intro[l], categories[p.category][l]].join(' ').toLowerCase().includes(word),
    ),
  )
  const [lead, ...rest] = matches
  const featured = !query.trim() && matches.length > 1
  const highlights = featured ? rest.slice(0, 3) : []
  const archive = featured ? rest.slice(3) : matches
  const search = l ? 'Search articles' : 'Artikel suchen'
  return (
    <>
      <header className="journal-head">
        <h1>
          {id === 'blog' ? 'Equa' : 'Blog'} <em>{id === 'blog' ? 'Journal' : categories[id][l]}.</em>
        </h1>
        <p className="body">{blogPages[id][2][l]}</p>
      </header>
      <div className="journal-topics">
        <nav aria-label={l ? 'Categories' : 'Themen'}>
          {Object.entries(categories).map(([key, title]) => (
            <a key={key} href={root + key + '/'} aria-current={key === id ? 'page' : undefined}>
              {key === 'blog' ? (
                <>
                  <span className="journal-all">{title[l]}</span>
                  <span className="journal-short">{l ? 'All' : 'Alle'}</span>
                </>
              ) : (
                title[l]
              )}
            </a>
          ))}
        </nav>
        <label>
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            value={query}
            aria-label={search}
            placeholder={search}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      {featured && (
        <div className="journal-edition">
          <Story post={lead} root={root} l={l} feature />
          <div className="journal-side">
            {highlights.map((p) => (
              <Story key={p.id} post={p} root={root} l={l} />
            ))}
          </div>
        </div>
      )}
      <div role="status" className="journal-status">
        {query.trim() &&
          (matches.length
            ? (l ? 'Results' : 'Treffer') + ' (' + matches.length + ')'
            : l
              ? 'No matching articles in this section.'
              : 'Kein Treffer in dieser Rubrik.')}
        {!matches.length && (
          <button onClick={() => setQuery('')}>{l ? 'Clear search' : 'Suche löschen'}</button>
        )}
      </div>
      {!!archive.length && (
        <section className="journal-archive">
          {featured && (
            <h2>
              {l ? 'More to ' : 'Mehr zum '}
              <em>{l ? 'read.' : 'Lesen.'}</em>
            </h2>
          )}
          <div>
            {archive.map((p) => (
              <Story key={p.id} post={p} root={root} l={l} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export function Blog({ id }) {
  const { lang, root } = useLang()
  const l = Number(lang === 'en')
  const post = posts.find((p) => p.id === id)
  return (
    <main className="journal">
      {post ? <Article post={post} l={l} root={root} /> : <Index id={id} l={l} root={root} />}
      <section className="journal-end">
        <h2>
          {l ? 'Your turn to ' : 'Selbst '}
          <em>{l ? 'split.' : 'rechnen.'}</em>
        </h2>
        <a className="pill dark" href={root + 'equa-split/'}>
          {l ? 'Explore calculators' : 'Alle Rechner'} <ArrowRight size={18} />
        </a>
      </section>
    </main>
  )
}
