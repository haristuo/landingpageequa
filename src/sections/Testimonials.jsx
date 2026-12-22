import { useLang } from '../LanguageContext'

export function Testimonials() {
  const { t, lang } = useLang()
  const { heading, items } = t.testimonials
  const [open, close] = lang === 'de' ? ['„', '“'] : ['“', '”']

  return (
    <section className="pilot-feedback" id="testimonials" aria-labelledby="feedback-heading">
      <h2 id="feedback-heading">
        {heading[0]} <em>{heading[1]}</em>
      </h2>
      <div className="pilot-quotes">
        {items.map(({ name, quote, role }) => (
          <figure key={name}>
            <blockquote>{open + quote + close}</blockquote>
            <figcaption>
              <em>{name}</em>
              <span>{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
