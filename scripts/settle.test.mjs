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
