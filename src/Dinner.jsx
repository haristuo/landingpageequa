import { useLang } from './LanguageContext'

export function Dinner() {
  const de = useLang().lang === 'de'
  return (
    <section id="how-it-works" className="dinner content">
      <div className="dinner-copy">
        <div>
          <p className="label">{de ? 'Kennst du das?' : 'Sound familiar?'}</p>
          <h2>
            {de ? 'Und dann kommt' : 'And then'}
            <br />
            <em>{de ? 'die Rechnung.' : 'the bill arrives.'}</em>
          </h2>
        </div>
        <p className="body">
          {de
            ? 'Sechs Freunde, ein Tisch am Meer. Alle wollen noch zum Sonnenuntergang an den Strand. Und du sitzt mit dem Bon da und fragst zum dritten Mal, wer den Wein hatte.'
            : 'Six friends at a table by the sea. Everyone’s heading to the beach for sunset. You’re still holding the receipt, asking for the third time who had the wine.'}
        </p>
      </div>
      <div className="dinner-scene">
        <img
          src="/dinner.webp"
          srcSet="/dinner-small.webp 960w, /dinner.webp 1942w"
          sizes="(max-width:760px) 96vw, (max-width:1600px) 86vw, 1380px"
          width="1942"
          height="809"
          loading="lazy"
          alt={
            de
              ? 'Sechs Freunde beim Abendessen am Strand der Adria'
              : 'Six friends having dinner by the Adriatic'
          }
        />
        <div className="table-talk">
          <p>{de ? 'Ich hatte nur Wasser.' : 'I only had water.'}</p>
          <p>{de ? 'War das Tiramisu für alle?' : 'Did we all share dessert?'}</p>
          <p>{de ? 'Ich schick’s dir morgen!' : 'I’ll pay you tomorrow!'}</p>
        </div>
      </div>
    </section>
  )
}
