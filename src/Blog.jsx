import { ArrowRight, ChevronRight, ScanLine, ReceiptText } from 'lucide-react'
import { useLang } from './LanguageContext'
import { blogPages, categories, posts } from './blog'
import { postBodies } from './postBodies'
import { pages } from './pages'
import { IPhoneDownload } from './components/IPhoneDownload'
import '@fontsource-variable/manrope'
import './blog.css'

function Cover({ post, l, eager }) {
  const scan = post.slug === 'belegscanner'
  return (
    <div className={'story-cover story-' + post.slug} aria-hidden="true">
      {scan && <b>{l ? 'Receipt' : 'Beleg'}<br/><span>{l ? 'scanner' : 'scannen'}</span></b>}
      <div className="story-picture">
        {scan && <strong><ScanLine />{l ? 'Scan receipt' : 'Bon scannen'}</strong>}
        <img src={post.image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {scan && <div className="story-total"><ReceiptText/>{l ? 'Total' : 'Summe'}<b>{l ? '€32.80' : '32,80 €'}</b></div>}
    </div>
  )
}

function Byline({ l, date = false }) {
  return (
    <div className="byline">
      <img width="34" height="34" src="/journal/app.webp" alt="" />
      <strong>{l ? 'Team Equa' : 'Equa-Team'}</strong>
      <span aria-hidden="true">·</span>
      {date ? <time dateTime="2026-12-23">{l ? 'Dec 23, 2026' : '23. Dez. 2026'}</time> : <span>{l ? '1 min read' : '1 Min. Lesezeit'}</span>}
    </div>
  )
}

function StoryCard({ post, lead = false }) {
  const { root, lang } = useLang()
  const l = Number(lang === 'en')
  return (
    <article className={lead ? 'story-card lead-story' : 'story-card'}>
      <Cover post={post} l={l} eager={lead}/>
      <div className="story-copy">
        <a className="story-tag" href={root + post.category + '/'}>{categories[post.category][l]}</a>
        <h2><a href={root + post.id + '/'}>{post.title[l]}</a></h2>
        <p>{post.intro[l]}</p>
        <div className="story-meta">
          <Byline l={l}/>
          {lead && <span aria-hidden="true">{l ? 'Go to article' : 'Zum Artikel'} <ArrowRight size={19}/></span>}
        </div>
      </div>
    </article>
  )
}

function Post({ post, l, root }) {
  const next = posts[(posts.indexOf(post) + 1) % posts.length]
  return (
    <article className="journal-post">
      <nav aria-label={l ? 'Breadcrumb' : 'Seitenpfad'}>
        <a href={root + 'blog/'}>Blog</a><ChevronRight size={14}/>
        <a className="story-tag" href={root + post.category + '/'}>{categories[post.category][l]}</a>
        {l ? '1 min read' : '1 Min. Lesezeit'}
      </nav>
      <h1>{post.title[l]}</h1>
      <Byline l={l} date />
      <Cover post={post} l={l} eager/>
      <p className="body">{post.intro[l]}</p>
      {postBodies[post.id].map(([de, en, heading]) => heading
        ? <h2 key={de}>{l ? en : de}</h2>
        : <p key={de}>{l ? en : de}</p>)}
      <a className="journal-link" href={root + post.link + '/'}>{pages[post.link][0][l]} <ArrowRight/></a>
      <aside>
        <small>{l ? 'Read next' : 'Weiterlesen'}</small>
        <a href={root + next.id + '/'}>{next.title[l]} <ArrowRight/></a>
        <a className="journal-link" href={root + 'blog/'}>{categories.blog[l]}</a>
      </aside>
    </article>
  )
}

export function Blog({ id }) {
  const { lang, root } = useLang()
  const l = Number(lang === 'en')
  const post = posts.find(entry => entry.id === id)
  const [first, ...others] = posts.filter(entry => id === 'blog' || id === entry.category)
  return (
    <main className="journal">
      {post ? <Post post={post} l={l} root={root} /> : <>
        <div className="journal-title">
          <h1>Equa Blog</h1>
          <nav aria-label={l ? 'Categories' : 'Kategorien'}>
            {Object.entries(categories).map(([key, title]) =>
              <a key={key} href={root + key + '/'} aria-current={key === id ? 'page' : undefined}>{title[l]}</a>)}
          </nav>
        </div>
        <StoryCard post={first} lead />
        <ul className="story-list">{others.map(item => <li key={item.id}><StoryCard post={item}/></li>)}</ul>
        <p className="body">{blogPages[id][2][l]}</p>
      </>}
      <section className="journal-download">
        <h2>Equa <span>{l ? 'for iPhone' : 'für iPhone'}</span></h2>
        <IPhoneDownload />
        <a className="journal-link" href={root+'rechner/'}>{l ? 'Split a bill online' : 'Rechnung im Browser teilen'}<ArrowRight size={18}/></a>
      </section>
    </main>
  )
}
