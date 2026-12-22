import { test } from 'node:test'
import assert from 'node:assert/strict'
import { asCSV, rentalCases } from './rental-cases.mjs'
import { calculate } from '../src/special.js'
import { settle } from '../src/settle.js'

test('Every press example matches both calculators with the late guest listed last', () => {
  const cases = rentalCases()
  assert.equal(cases.length, 126)
  assert.equal(new Set(cases.map((row) => row.slice(0, 3).join('/'))).size, 126)
  assert.equal(Math.max(...cases.map((row) => row[8])), 4235)
  for (const [count, nights, missed, stayed, price, total, a, b, diff] of cases) {
    const members = Array.from({ length: count }, (_, i) => i)
    const expenses = Array.from({ length: nights }, (_, i) => ({
      payer: 0,
      amount: String(price / 100),
      members: i < missed ? members.slice(0, -1) : members,
    }))
    const nightly = settle(count, expenses)
    const perGuest = calculate('personennaechte', {
      values: { total: String(total / 100) },
      people: members.map((i) => ({ value: String(i === count - 1 ? stayed : nights) })),
    })
    assert.equal(nightly.total, perGuest.total)
    assert.equal(nightly.costs.at(-1), a)
    assert.equal(perGuest.costs.at(-1), b)
    assert.equal(diff, b - a)
  }
})
test('CSV files use local numeric formats and contain the illustrated weekend', () => {
  assert.equal(asCSV('de').trim().split('\r\n').length, 127)
  assert.equal(asCSV('en').trim().split('\r\n').length, 127)
  assert.ok(asCSV('de').includes('3;2;1;1;180,00;360,00;60,00;72,00;12,00'))
  assert.ok(asCSV('en').includes('3,2,1,1,180.00,360.00,60.00,72.00,12.00'))
})
