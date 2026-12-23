import { useEffect, useRef, useState } from 'react'
import { ArrowRight, RotateCcw, Trophy, Timer, Check, X } from 'lucide-react'
import { useLang } from './LanguageContext'
import './quiz-demo.css'

// Local practice game. Mia has a scripted answer for each question.
const questions = [
  [
    ['Welche Insel gehört zu Spanien?', 'Which island belongs to Spain?'],
    ['Capri', 'Ibiza', 'Santorini', 'Malta'],
    1,
    1,
  ],
  [
    ['Wie viele Minuten sind sechs Stunden?', 'How many minutes are in six hours?'],
    ['240', '300', '360', '480'],
    2,
    1,
  ],
  [
    ['Welche Stadt liegt am Vesuv?', 'Which city sits near Mount Vesuvius?'],
    [
      ['Neapel', 'Naples'],
      ['Athen', 'Athens'],
      ['Palermo', 'Palermo'],
      ['Lissabon', 'Lisbon'],
    ],
    0,
    0,
  ],
  [
    ['Wie viele Kanten hat ein Würfel?', 'How many edges does a cube have?'],
    ['6', '8', '10', '12'],
    3,
    1,
  ],
]

export function QuizDemo({ article = false }) {
  const { lang, root } = useLang()
  const l = Number(lang === 'en')
  const [round, setRound] = useState(-1)
  const [answers, setAnswers] = useState([])
  const [seconds, setSeconds] = useState(20)
  const [timed, setTimed] = useState(true)
  const deadline = useRef(0)
  const panel = useRef(null)
  const active = round >= 0 && round < questions.length
  const answered = active && answers.length > round
  const mine = answers.filter((value, i) => value === questions[i][2]).length
  const mia = questions.slice(0, answers.length).filter((q) => q[2] === q[3]).length
  const [title, options, correct] = questions[round] || []
  const label = (i) => (typeof options[i] === 'string' ? options[i] : options[i][l])
  useEffect(() => {
    if (!timed || !active || answered) return
    const tick = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
      setSeconds(left)
      if (!left) setAnswers((a) => (a.length === round ? [...a, -1] : a))
    }, 200)
    return () => clearInterval(tick)
  }, [round, active, answered, timed])
  const t = (de, en) => (l ? en : de)
  const won = mine > mia
  const intro = round < 0
  const done = !intro && !active
  const last = round === questions.length - 1
  const selected = answers[round]
  function advance(to) {
    if (to < 1) setAnswers([])
    setRound(to)
    setSeconds(20)
    deadline.current = Date.now() + 20000
    panel.current.focus({ preventScroll: true })
    if (to === 0)
      requestAnimationFrame(() => {
        if (!panel.current) return
        const box = panel.current.getBoundingClientRect()
        if (box.bottom > window.innerHeight || box.top < 0)
          panel.current.scrollIntoView({ block: 'center', behavior: 'instant' })
      })
  }
  function answer(i, now) {
    const value = timed && now >= deadline.current ? -1 : i
    setAnswers((a) => (a.length === round ? [...a, value] : a))
  }
  function player(isMia) {
    const name = isMia ? 'Mia' : t('Du', 'You')
    const leader = done && (isMia ? mia > mine : won)
    return (
      <div className={'duel-player' + (leader ? ' leader' : '')}>
        <div>
          <img
            src={isMia ? '/duel/mia.svg' : '/duel/you.svg'}
            width="120"
            height="120"
            alt=""
            fetchPriority="low"
          />
          {leader && <Trophy aria-hidden="true" size={30} />}
        </div>
        <b>{name}</b>
        {!intro && (
          <span className="duel-track" aria-hidden="true">
            {questions.map((q, i) => (
              <i
                key={i}
                className={
                  i >= answers.length ? '' : (isMia ? q[3] : answers[i]) === q[2] ? 'hit' : 'miss'
                }
              />
            ))}
          </span>
        )}
      </div>
    )
  }
  return (
    <section className={'duel' + (article ? ' duel-inline' : '')} id="quiz">
      {!article && (
        <div className="duel-intro">
          <span className="duel-kicker">
            Equa Pro &nbsp; / &nbsp; {t('Quizduell', 'Quiz challenge')}
          </span>
          <h2>
            {t('Wer zahlt', 'Who pays')}
            <br />
            <em>{t('den Kaffee?', 'for coffee?')}</em>
            <img src="/duel/cappuccino.svg" width="118" height="97" fetchPriority="low" alt="" />
          </h2>
          <p>
            {t(
              'Du schuldest Mia 4 €. Gewinnst du das Duell, geht der Kaffee auf sie. Bei Gleichstand oder Niederlage bleiben die 4 € offen.',
              'Mia covered your €4 coffee. Beat her over four questions and it’s on her. Draw or lose and you still owe her €4.',
            )}
          </p>
          <a href={root + 'blog/quizduell/'}>
            {t('So funktioniert das Duell', 'How the challenge works')} <ArrowRight size={19} />
          </a>
        </div>
      )}
      <div
        className="duel-card"
        ref={panel}
        tabIndex={-1}
        role="group"
        data-phase={intro ? 'start' : active ? 'play' : 'result'}
        aria-label={t('Quiz-Demo', 'Quiz demo')}
      >
        <div className="duel-ticket">
          <span>{t('Proberunde', 'Practice round')}</span>
          <span>{t('Cappuccino · 4,00 €', 'Cappuccino · €4.00')}</span>
        </div>
        <div className="duel-score">
          {player(false)}
          {intro ? (
            <img
              className="duel-vs"
              src="/duel/versus.svg"
              width="88"
              height="88"
              alt={t('gegen', 'versus')}
              fetchPriority="low"
            />
          ) : (
            <strong
              key={mine + '-' + mia}
              aria-live="polite"
              aria-label={t('Du ' + mine + ', Mia ' + mia, 'You ' + mine + ', Mia ' + mia)}
            >
              {mine} <span>:</span> {mia}
            </strong>
          )}
          {player(true)}
        </div>
        <div className="duel-body" key={round}>
          {intro ? (
            <>
              <h3>{t('Vier Fragen gegen Mia', 'Four questions against Mia')}</h3>
              <label>
                <Timer size={18} aria-hidden="true" />
                {t('20 Sekunden pro Frage', '20 seconds per question')}
                <input type="checkbox" checked={timed} onChange={() => setTimed(!timed)} />
              </label>
              <button className="duel-go" onClick={() => advance(0)}>
                {t('Proberunde starten', 'Play a practice round')} <ArrowRight size={20} />
              </button>
            </>
          ) : active ? (
            <>
              <div className="duel-count">
                <span>
                  {t('Frage', 'Question')} {round + 1} / {questions.length}
                </span>
                {timed && (
                  <span className={seconds <= 5 ? 'urgent' : ''}>
                    <Timer size={16} /> {seconds} s
                  </span>
                )}
              </div>
              {timed && (
                <div className="duel-time">
                  <span style={{ width: seconds * 5 + '%' }} className={seconds <= 5 ? 'urgent' : ''} />
                </div>
              )}
              <h3 aria-live="polite">{title[l]}</h3>
              <div className="duel-answers">
                {options.map((_, i) => (
                  <button
                    key={i}
                    disabled={answered}
                    onClick={() => answer(i, Date.now())}
                    className={answered ? (i === correct ? 'right' : i === selected ? 'wrong' : '') : ''}
                  >
                    <span>
                      {answered && i === correct ? (
                        <Check size={16} />
                      ) : answered && i === selected ? (
                        <X size={16} />
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </span>
                    {label(i)}
                  </button>
                ))}
              </div>
              <div className="duel-feedback" role="status">
                {answered && (
                  <>
                    <b>
                      {selected === correct
                        ? t('Richtig!', 'Correct!')
                        : selected < 0
                          ? t('Zeit vorbei.', 'Time’s up.')
                          : t('Leider falsch.', 'Incorrect.')}
                    </b>
                    {selected !== correct && (
                      <span className="sr-only">
                        {t('Lösung ', 'Answer ')}
                        {label(correct)}.
                      </span>
                    )}
                    <span>
                      {t('Mias Tipp', 'Mia chose')} · {label(questions[round][3])}
                    </span>
                  </>
                )}
              </div>
              <button className="duel-go" disabled={!answered} onClick={() => advance(round + 1)}>
                {!answered
                  ? t('Wähle eine Antwort', 'Choose an answer')
                  : last
                    ? t('Zum Ergebnis', 'See result')
                    : t('Nächste Frage', 'Next question')}
                {answered && <ArrowRight size={18} />}
              </button>
            </>
          ) : (
            <>
              {won && (
                <div className="duel-confetti" aria-hidden="true">
                  {Array.from({ length: 18 }, (_, i) => (
                    <i
                      key={i}
                      style={{ left: 4 + ((i * 37) % 92) + '%', animationDelay: (i % 6) * 0.075 + 's' }}
                    />
                  ))}
                </div>
              )}
              <h3 aria-live="polite">
                {won
                  ? t('Du gewinnst!', 'You win!')
                  : mine === mia
                    ? t('Unentschieden', 'A draw')
                    : t('Mia gewinnt', 'Mia wins')}
              </h3>
              <p>
                {won
                  ? t('Mia würde dir die 4 € erlassen.', 'Mia would waive your €4.')
                  : t('Du würdest Mia weiter 4 € schulden.', 'You would still owe Mia €4.')}
              </p>
              <button className="duel-go" onClick={() => advance(-1)}>
                <RotateCcw size={17} />
                {t('Noch mal spielen', 'Play again')}
              </button>
            </>
          )}
        </div>
        <small>
          {t('Mia ist simuliert · Keine echte Buchung', 'Simulated opponent · No real balance')}
        </small>
      </div>
    </section>
  )
}
