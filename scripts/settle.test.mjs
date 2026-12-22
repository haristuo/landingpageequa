import test from 'node:test'
import assert from 'node:assert/strict'
import { allocate, cents, settle } from '../src/settle.js'
const item = (amount, payer, members = [0, 1, 2]) => ({ amount, payer, members })
test('boat, dinner, taxi', () => {
  const r = settle(3, [item('120', 0), item('60', 1), item('30', 2)])
  assert.deepEqual(r.costs, [7000, 7000, 7000])
  assert.deepEqual(r.transfers, [
    { from: 2, to: 0, amount: 4000 },
    { from: 1, to: 0, amount: 1000 },
  ])
  assert.deepEqual(settle(3, [item('120', 0), item('60', 1), item('30', 2, [0, 2])]).transfers, [
    { from: 2, to: 0, amount: 4500 },
  ])
})
test('tip and precision', () => {
  assert.equal(cents('10,01'), 1001)
  assert.ok(Number.isNaN(cents('0.009')))
  assert.deepEqual(allocate(1000, [1, 1, 1]), [334, 333, 333])
  const rows = [item('16', 0, [0]), item('32', 0, [1, 2]), item('9', 0)]
  assert.deepEqual(settle(3, rows, '10').costs, [2090, 2090, 2090])
  assert.equal(settle(3, rows, '100.01'), null)
  assert.equal(settle(3, rows, '7,5').bonus, 428)
  assert.equal(settle(3, [item('8', 0, [])]), null)
})
test('all cents accounted for after settlement', () => {
  for (let n = 2; n <= 30; n++) {
    const items = Array.from({ length: n }, (_, i) =>
      item(String((i + 1) * 1.25), i, [i, (i + 1) % n]),
    )
    const { paid, costs, total, transfers } = settle(n, items, '12.5')
    for (const { from, to, amount } of transfers) {
      paid[from] += amount
      paid[to] -= amount
    }
    assert.deepEqual(paid, costs)
    assert.equal(
      total,
      costs.reduce((a, b) => a + b, 0),
    )
  }
})

import { dinnerItems } from '../src/restaurantBill.js'
import { guides } from '../src/guides.js'
import { topics, pages } from '../src/pages.js'

test('shared dinner, individual dishes and proportional tip', () => {
  const dishes = dinnerItems()
  const original = settle(6, dishes, '10')
  assert.equal(original.total, 21648)
  assert.equal(original.bonus, 1968)
  assert.deepEqual(original.costs, [3375, 2535, 4145, 4144, 4144, 3305])
  dishes[3].members = [0, 1, 2, 3, 4]
  const wine = settle(6, dishes, '10')
  assert.equal(wine.total, original.total)
  assert.ok(wine.costs[1] > original.costs[1])
  assert.equal(wine.costs[5], original.costs[5])
  assert.equal(settle(6, dishes).total, 19680)
  dishes[1].amount = '0'
  assert.equal(settle(6, dishes), null)
})
test('guides match their worked examples and only reference existing pages', () => {
  const examples = {
    'spritkosten-teilen': [38, 38, 20],
    'ferienhaus-kosten': [165, 165, 75],
    'festival-kosten': [38, 47, 38, 47],
    'skiurlaub-kosten': [180, 180, 151, 90],
    'camping-kosten': [25, 25, 33],
    'taxi-teilen': [6, 12, 21],
    'geschenk-aufteilen': [22, 22, 22, 22],
    geburtstag: [0, 43, 43, 32],
    grillabend: [12, 16, 12, 16],
    'einkauf-teilen': [17, 20, 17],
    umzugskosten: [56, 72],
    'sportplatz-kosten': [16, 16, 16, 8, 12],
    brunch: [26, 21.5, 21.5],
    lieferdienst: [13, 11, 17],
    'nebenkosten-wg': [120, 30, 90],
  }
  for (const [id, { people, items, related }] of Object.entries(guides)) {
    assert.deepEqual(
      settle(people.length, items).costs,
      examples[id].map((x) => x * 100),
      id,
    )
    assert.ok(
      related.every((k) => Object.hasOwn(pages, k)),
      id,
    )
    assert.ok(
      topics.some(([, links]) => links.includes(id)),
      id,
    )
  }
})

test('Napoli demo keeps excluded guests at zero and assigns spare cents in list order', () => {
  assert.deepEqual(allocate(9600, [1, 1, 0, 1]), [3200, 3200, 0, 3200])
  assert.deepEqual(allocate(8250, [1, 1, 1, 1]), [2063, 2063, 2062, 2062])
  assert.deepEqual(allocate(1800, [0, 0, 1, 0]), [0, 0, 1800, 0])
})
