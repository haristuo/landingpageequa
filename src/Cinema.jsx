import { stories as program } from './seasons'
import { useState, useRef, useEffect } from 'react'
import { Play, Sparkle } from 'lucide-react'
import { useLang } from './LanguageContext'
import './cinema.css'

function setCaptions(video, de) {
  for (const track of video.textTracks)
    track.mode = !de && track.language === 'en' ? 'showing' : 'disabled'
}

export function Cinema({ selected, select }) {
  const { lang } = useLang()
  const de = lang === 'de'
  const [playing, start] = useState(null)
  const started = playing === selected
  const players = useRef([])
  const screen = useRef(null)
  useEffect(() => {
    const section = window.location.hash.slice(1)
    if (!['kino', 'features', 'how-it-works', 'download'].includes(section)) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const film = program[selected]
  const title = film.film[de ? 0 : 1]

  useEffect(() => {
    const video = players.current[selected]
    const observer = new IntersectionObserver(([entry]) => {
      if (
        !entry.isIntersecting &&
        !document.fullscreenElement &&
        !video.webkitDisplayingFullscreen &&
        document.pictureInPictureElement !== video
      )
        video.pause()
    })
    observer.observe(screen.current)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [selected])

  useEffect(() => {
    if (!started) return
    const video = players.current[selected]
    setCaptions(video, de)
    video.focus({ preventScroll: true })
  }, [selected, started, de])

  function show(index) {
    const player = players.current[index]
    players.current[selected].pause()
    select(index)
    start(index)
    if (!player.hasAttribute('src')) {
      const base = '/filme/' + program[index].id
      const compact =
        window.matchMedia('(max-width: 720px)').matches || navigator.connection?.saveData
      player.poster = base + '.webp'
      player.src = base + (compact ? '-mobile.mp4' : '.mp4')
    } else player.currentTime = 0
    player.play().catch(() => {
      /* Keep the native controls available if playback needs another tap. */
    })
  }

  return (
    <section className="kino" id="kino" aria-labelledby="kino-title">
      <div className="kino-inner">
        <h2 id="kino-title">
          <Sparkle aria-hidden="true" />
          {de ? 'Kino für ' : 'Cinema for '}
          <em>{de ? 'vier.' : 'four.'}</em>
          <Sparkle aria-hidden="true" />
        </h2>
        <div className="kino-screen" ref={screen}>
          {program.map(
            (item, i) =>
              item && (
                <video
                  key={item.id}
                  ref={(node) => {
                    players.current[i] = node
                  }}
                  hidden={!started || selected !== i}
                  aria-label={item.film[de ? 0 : 1]}
                  controls
                  playsInline
                  preload="none"
                  onEnded={() => {
                    if (selected === i && !document.fullscreenElement) start(null)
                  }}
                >
                  <track
                    kind="captions"
                    label="Deutsch"
                    srcLang="de"
                    src={'/filme/' + item.id + '.de.vtt'}
                  />
                  <track
                    kind="captions"
                    label="English"
                    srcLang="en"
                    src={'/filme/' + item.id + '.en.vtt'}
                  />
                </video>
              ),
          )}
          {!started && (
            <button
              className="kino-play"
              onClick={() => show(selected)}
              aria-label={(de ? 'Film abspielen – ' : 'Play film – ') + title}
            >
              <img
                loading="lazy"
                decoding="async"
                src={'/filme/' + film.id + '.webp'}
                width="1920"
                height="1080"
                alt=""
              />
              <span>
                <Play aria-hidden="true" fill="currentColor" />
              </span>
              <strong>{title}</strong>
              <time dateTime="PT28S">0:28</time>
            </button>
          )}
        </div>
        <ol className="kino-seats" aria-label={de ? 'Filmprogramm' : 'Films'}>
          {program.map((item, i) => {
            const number = String(i + 1).padStart(2, '0')
            const label = item.city[de ? 0 : 1]
            return (
              <li key={number}>
                <button
                  type="button"
                  aria-pressed={i === selected}
                  aria-label={
                    (item ? (de ? 'Abspielen' : 'Play') + ' · ' : '') +
                    (de ? 'Folge ' : 'Episode ') +
                    number +
                    ' · ' +
                    label +
                    ' · ' +
                    item.season[de ? 0 : 1]
                  }
                  onClick={() => show(i)}
                >
                  <b>{number}</b>
                  <span>
                    <small>{item.season[de ? 0 : 1]}</small>
                    {label}
                  </span>
                  {item && <Play aria-hidden="true" size={14} fill="currentColor" />}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
