import { allocate } from '../src/settle.js'

// One guest arrives late and comes last in the list. Each calendar night is
// a separate expense. Tied remainders go to the earlier names, as in the UI.
export function rentalCases() {
  const cases = []
  const price = 18000
  for (let guests = 3; guests <= 8; guests++) {
    for (let nights = 2; nights <= 7; nights++) {
      for (let missed = 1; missed < nights; missed++) {
        const stayed = nights - missed
        const weights = [...Array(guests - 1).fill(nights), stayed]
        const byNight = allocate(price, Array(guests).fill(1)).at(-1) * stayed
        const byGuest = allocate(nights * price, weights).at(-1)
        cases.push([
          guests,
          nights,
          missed,
          stayed,
          price,
          price * nights,
          byNight,
          byGuest,
          byGuest - byNight,
        ])
      }
    }
  }
  return cases
}

export function asCSV(lang) {
  const header =
    lang === 'de'
      ? 'Gaeste;Naechte;Verpasste_Naechte;Naechte_spaeter_Gast;Nachtpreis_EUR;Gesamt_EUR;Anteil_nach_Belegung_EUR;Anteil_nach_Personennaechten_EUR;Differenz_EUR'
      : 'Guests,Nights,Nights_missed,Late_guest_nights,Price_per_night_EUR,Total_EUR,Late_guest_by_occupancy_EUR,Late_guest_by_guest_nights_EUR,Difference_EUR'
  const rows = rentalCases().map((row) =>
    row
      .map((v, i) => {
        if (i < 4) return v
        const decimal = (v / 100).toFixed(2)
        return lang === 'de' ? decimal.replace('.', ',') : decimal
      })
      .join(lang === 'de' ? ';' : ','),
  )
  return '\uFEFF' + [header, ...rows, ''].join('\r\n')
}
