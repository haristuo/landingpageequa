import { useEffect, useRef } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { useLang } from './LanguageContext'
import { films } from './films'
import './film.css'

export function Film({ film }) {
  const { root, lang } = useLang()
  const l = Number(lang === 'en')
  const { story, base, number, accent } = film
  const player = useRef(null)
  const title = story.film[l]
  const cues = import.meta.env.EQUA_CAPTIONS[base + '.' + lang + '.vtt']
  useEffect(() => {
    for (const track of player.current.textTracks)
      track.mode = track.language === lang ? 'showing' : 'disabled'
  }, [lang])

  function jump(seconds) {
    const video = player.current
    video.currentTime = seconds
    video.focus({ preventScroll: true })
    video.scrollIntoView({ block: 'center' })
    video.play().catch(() => { /* Native controls remain available. */ })
  }

  return (
    <main className="film-page">
      <section className="kino">
        <div className="kino-inner">
          <div className="film-location">
            <MapPin size={16} aria-hidden="true" />
            {story.city[l]} · {l ? 'Episode' : 'Folge'} {number} · <time dateTime="PT28S">0:28</time>
          </div>
          <h1>{title.slice(0, -accent[l].length)}<em>{accent[l]}</em></h1>
          <div className="kino-screen">
            <video
              ref={player}
              aria-label={title}
              controls
              playsInline
              preload="none"
              width="1920"
              height="1080"
              poster={base + '.webp'}
            >
              <source media="(max-width: 760px)" src={base + '-mobile.mp4'} type="video/mp4" />
              <source src={base + '.mp4'} type="video/mp4" />
              <track kind="captions" label="Deutsch" srcLang="de" src={base + '.de.vtt'} default={!l} />
              <track kind="captions" label="English" srcLang="en" src={base + '.en.vtt'} default={!!l} />
              {l ? 'Read the transcript below.' : 'Das Transkript steht unter dem Film.'}
            </video>
          </div>
          <p className="body">{film.description[l]}</p>
        </div>
      </section>
      <article className="reading">
        <h2>{film.question[l]}</h2>
        <p>{film.answer[l]}</p>
        <p><strong>{film.result[l]}</strong></p>
        <p>{film.tip[l]}</p>
        <a className="pill dark" href={root + story.calculator[0] + '/#tool'}>
          {story.calculator[1 + l]} <ArrowUpRight size={19} aria-hidden="true" />
        </a>
        <details className="film-transcript">
          <summary>{l ? 'Film transcript' : 'Transkript zum Film'}</summary>
          <ol>
            {cues.map(([seconds, text]) => {
              const time = '0:' + String(Math.floor(seconds)).padStart(2, '0')
              return (
                <li key={seconds}>
                  <button type="button" aria-label={(l ? 'Play from ' : 'Abspielen ab ') + time}
                    onClick={() => jump(seconds)}>{time}</button>
                  <span>{text}</span>
                </li>
              )
            })}
          </ol>
        </details>
      </article>
      <section className="related">
        <h2>{l ? 'More short films' : 'Weitere Kurzfilme'}</h2>
        {Object.values(films).filter(f => f !== film).map(f => (
          <a key={f.slug} href={root + f.slug + '/'}>
            {f.label[l]} <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </section>
    </main>
  )
}
