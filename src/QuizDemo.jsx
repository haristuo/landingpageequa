import { useEffect, useRef, useState } from 'react'
import { ArrowRight, RotateCcw, Trophy } from 'lucide-react'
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
  const answered = answers.length > round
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
  function advance(to) {
    if (to < 1) setAnswers([])
    setRound(to)
    setSeconds(20)
    deadline.current = Date.now() + 20000
    panel.current.focus({ preventScroll: true })
    if (window.innerWidth < 900) panel.current.scrollIntoView({ block: 'center' })
  }
  function answer(i, now) {
    const value = timed && now >= deadline.current ? -1 : i
    setAnswers((a) => (a.length === round ? [...a, value] : a))
  }
  return (
    <section className={'duel' + (article ? ' duel-inline' : '')} id="quiz">
      {!article && (
        <div>
          <span className="duel-kicker">
            <Trophy size={18} /> Equa Pro · {l ? 'Quiz preview' : 'Quizduell · Vorschau'}
          </span>
          <h2>
            {l ? 'Play for ' : 'Spielen wir um '}
            <em>{l ? 'coffee?' : 'den Kaffee?'}</em>
          </h2>
          <p>
            {l
              ? 'Mia paid for coffee. You owe her €4. If you both agree to play and you win, she waives your share. A draw or a loss leaves it open.'
              : 'Mia hat den Kaffee bezahlt. Du schuldest ihr 4 €. Wenn ihr beide spielen wollt und du gewinnst, erlässt sie dir deinen Anteil. Bei Gleichstand oder Niederlage bleiben die 4 € offen.'}
          </p>
          <a href={root + 'blog/quizduell/'}>
            {l ? 'How the challenge works' : 'So funktioniert das Duell'} <ArrowRight size={18} />
          </a>
        </div>
      )}
      <div
        className="duel-card"
        ref={panel}
        tabIndex={-1}
        role="group"
        aria-label={l ? 'Quiz demo' : 'Quiz-Demo'}
      >
        <div className="duel-score">
          <span>{l ? 'You' : 'Du'}</span>
          <strong>
            {mine} : {mia}
          </strong>
          <span>Mia</span>
        </div>
        {round < 0 ? (
          <>
            <img src="/journal/quizduell.webp" alt="" width="600" height="400" loading="lazy" />
            <h3>{l ? 'Four questions against Mia' : 'Vier Fragen gegen Mia'}</h3>
            <label>
              <input type="checkbox" checked={timed} onChange={() => setTimed(!timed)} />
              {l ? '20 seconds per question' : '20 Sekunden pro Frage'}
            </label>
            <button className="duel-go" onClick={() => advance(0)}>
              {l ? 'Play a practice round' : 'Proberunde starten'} <ArrowRight size={18} />
            </button>
          </>
        ) : active ? (
          <>
            <div className="duel-count">
              <span>
                {l ? 'Question' : 'Frage'} {round + 1} / 4
              </span>
              {timed && <span>{seconds} s</span>}
            </div>
            <h3 aria-live="polite">{title[l]}</h3>
            <div className="duel-answers">
              {options.map((_, i) => (
                <button
                  key={i}
                  disabled={answered}
                  onClick={() => answer(i, Date.now())}
                  className={
                    answered ? (i === correct ? 'right' : i === answers[round] ? 'wrong' : '') : ''
                  }
                >
                  {String.fromCharCode(65 + i)} · {label(i)}
                </button>
              ))}
            </div>
            {answered && (
              <>
                <p role="status">
                  {answers[round] === correct
                    ? l
                      ? 'Correct!'
                      : 'Richtig!'
                    : (answers[round] < 0
                        ? l
                          ? 'Time’s up. '
                          : 'Zeit vorbei. '
                        : l
                          ? 'Incorrect. '
                          : 'Leider falsch. ') +
                      (l ? 'Answer' : 'Lösung') +
                      ' ' +
                      label(correct)}
                </p>
                <button className="duel-go" onClick={() => advance(round + 1)}>
                  {round === 3
                    ? l
                      ? 'See result'
                      : 'Zum Ergebnis'
                    : l
                      ? 'Next question'
                      : 'Nächste Frage'}{' '}
                  <ArrowRight size={18} />
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <Trophy size={44} aria-hidden="true" />
            <h3 aria-live="polite">
              {mine > mia
                ? l
                  ? 'You win!'
                  : 'Du gewinnst!'
                : mine === mia
                  ? l
                    ? 'A draw'
                    : 'Unentschieden'
                  : l
                    ? 'Mia wins'
                    : 'Mia gewinnt'}
            </h3>
            <p>
              {mine > mia
                ? l
                  ? 'Mia would waive your €4.'
                  : 'Mia würde dir die 4 € erlassen.'
                : l
                  ? 'You would still owe Mia €4.'
                  : 'Du würdest Mia weiter 4 € schulden.'}
            </p>
            <button className="duel-go" onClick={() => advance(-1)}>
              <RotateCcw size={17} />
              {l ? 'Play again' : 'Noch mal spielen'}
            </button>
          </>
        )}
        <small>
          {l
            ? 'Demo · Simulated opponent · No real balance'
            : 'Demo · Mia ist simuliert · Keine echte Buchung'}
        </small>
      </div>
    </section>
  )
}
