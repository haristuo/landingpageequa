// Two monthly net incomes totalling €4,000. All amounts are exact whole euros.
export function incomeCases() {
  return [900, 1200, 1500, 1800, 2100].flatMap(rent =>
    [50, 55, 60, 65, 70].map(percent => {
      const first = rent * percent / 100
      const change = first - rent / 2
      return [
        percent * 40, (100 - percent) * 40, rent, rent / 2, first, rent - first,
        change, 0 - change, change * 12, (0 - change) * 12,
      ]
    }),
  )
}

export function incomeCSV(lang) {
  const header = lang === 'de'
    ? 'Netto_A_EUR;Netto_B_EUR;Monatsmiete_EUR;Halbe_Miete_je_Person_EUR;Miete_nach_Einkommen_A_EUR;Miete_nach_Einkommen_B_EUR;Differenz_Monat_A_EUR;Differenz_Monat_B_EUR;Differenz_Jahr_A_EUR;Differenz_Jahr_B_EUR'
    : 'Net_income_A_EUR,Net_income_B_EUR,Monthly_rent_EUR,Half_rent_each_EUR,Income_split_A_EUR,Income_split_B_EUR,Monthly_change_A_EUR,Monthly_change_B_EUR,Annual_change_A_EUR,Annual_change_B_EUR'
  const rows = incomeCases().map(row => row.join(lang === 'de' ? ';' : ','))
  return '\uFEFF' + [header, ...rows, ''].join('\r\n')
}
