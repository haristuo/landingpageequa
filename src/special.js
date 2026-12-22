import { allocate, cents } from './settle.js'

// Raw input stays as text until validation. Only integer cents reach the allocation step.
const fields = {
  total: ['Gesamtkosten', 'Total cost', '€'],
  bill: ['Rechnung', 'Bill', '€'],
  rate: ['Trinkgeld', 'Tip', '%'],
  distance: ['Strecke', 'Distance', 'km'],
  usage: ['Liter pro 100 km', 'Litres per 100 km', 'l'],
  price: ['Preis pro Liter', 'Price per litre', '€'],
  extra: ['Maut und Parken', 'Tolls and parking', '€'],
  deposit: ['Pfand pro Stück', 'Deposit per item', '€'],
  items: ['Ausgeliehen', 'Items borrowed', '×'],
  spent: ['Aus der Kasse bezahlt', 'Spent from the pot', '€'],
}
const weights = {
  income: ['Nettoeinkommen', 'Net income', '€'],
  percent: ['Prozentanteil', 'Percentage', '%'],
  shares: ['Anteile', 'Shares', '×'],
  nights: ['Nächte', 'Nights', '×'],
  kept: ['Behalten', 'Kept', '×'],
  paid: ['Eingezahlt', 'Contributed', '€'],
}
export const models = {
  'kosten-nach-einkommen': {
    values: { total: '1500' },
    weight: 'income',
    entries: ['2400', '1600'],
  },
  'kosten-prozentual-teilen': {
    values: { total: '245' },
    weight: 'percent',
    entries: ['50', '30', '20'],
  },
  'kosten-nach-anteilen': { values: { total: '175' }, weight: 'shares', entries: ['2', '2', '1'] },
  personennaechte: { values: { total: '360' }, weight: 'nights', entries: ['2', '2', '1'] },
  fahrtkostenrechner: {
    values: { distance: '400', usage: '6.5', price: '1.80', extra: '13.20' },
    entries: ['', '', ''],
  },
  trinkgeldrechner: { values: { bill: '85', rate: '10' }, entries: ['', '', ''] },
  'pfand-rechner': {
    values: { bill: '16', deposit: '3', items: '4' },
    weight: 'kept',
    entries: ['0', '0', '0', '1'],
  },
  reisekasse: { values: { spent: '225' }, weight: 'paid', entries: ['100', '80', '60'] },
}
export const fieldLabel = (key, l) => (fields[key] || weights[key])[l]
export const fieldUnit = (key) => (fields[key] || weights[key])[2]
export function initialSplit(id, blank = false) {
  const { values, entries } = models[id]
  return {
    values: blank ? Object.fromEntries(Object.keys(values).map((k) => [k, ''])) : { ...values },
    people: (blank ? ['', ''] : entries).map((value, i) => ({
      name: blank ? '' : ['Liv', 'Ben', 'Ada', 'Nina'][i],
      value,
    })),
  }
}
const integer = (s) => (/^\d{1,5}$/.test(s) ? Number(s) : NaN)
// Pumps often display a third decimal. Keep thousandths until the full trip is priced.
function fuelPrice(s) {
  return /^\d{1,3}([.,]\d{0,3})?$/.test(s) ? Math.round(Number(s.replace(',', '.')) * 1000) : NaN
}
export function calculate(id, { values, people }) {
  const { weight } = models[id]
  const count = people.length
  if (count < 2 || count > 30) return null
  const numbers = Object.fromEntries(
    Object.entries(values).map(([k, v]) => [
      k,
      k === 'items' ? integer(v) : k === 'price' ? fuelPrice(v) : cents(v),
    ]),
  )
  if (Object.keys(models[id].values).some((k) => !(numbers[k] >= 0))) return null
  const w = people.map(({ value }) =>
    !weight ? 1 : ['nights', 'kept'].includes(weight) ? integer(value) : cents(value),
  )
  if (w.some((x) => !(x >= 0))) return null
  const sum = w.reduce((a, b) => a + b, 0)
  const equal = Array(count).fill(1)
  const { bill, rate, distance, usage, price, extra, deposit, items, spent } = numbers
  switch (id) {
    case 'trinkgeldrechner': {
      if (!bill || rate > 10000) return null
      const tip = Math.round((bill * rate) / 10000)
      return { total: bill + tip, costs: allocate(bill + tip, equal), tip }
    }
    case 'fahrtkostenrechner': {
      if (!distance || !usage || !price || distance > 10000000 || usage > 10000 || price > 100000)
        return null
      const fuel = Number((BigInt(distance) * BigInt(usage) * BigInt(price) + 5000000n) / 10000000n)
      if (!fuel && !extra) return null
      return { total: fuel + extra, costs: allocate(fuel + extra, equal), fuel }
    }
    case 'pfand-rechner': {
      if (!items || !deposit || sum > items) return null
      const costs = allocate(bill, equal).map((part, i) => part + w[i] * deposit)
      return { total: bill + sum * deposit, costs, refund: (items - sum) * deposit }
    }
    case 'reisekasse': {
      if (!sum && !spent) return null
      const costs = allocate(spent, equal)
      return { total: spent, costs, balance: w.map((v, i) => v - costs[i]), left: sum - spent }
    }
    default: {
      if (!numbers.total || !sum || (weight === 'percent' && sum !== 10000)) return null
      // Keep amount × weight inside the safe integer range, even for large incomes.
      if (w.some((v) => !Number.isSafeInteger(v * numbers.total))) return null
      const result = { total: numbers.total, costs: allocate(numbers.total, w) }
      if (weight === 'nights') result.nights = sum
      return result
    }
  }
}
