export function cents(value) {
  return /^\d{1,6}([.,]\d{0,2})?$/.test(value)
    ? Math.round(Number(value.replace(',', '.')) * 100)
    : NaN
}
// Allocate by largest fractional remainder, breaking ties in input order.
export function allocate(amount, weights) {
  const sum = weights.reduce((a, b) => a + b, 0)
  const parts = weights.map((w) => Math.floor((amount * w) / sum))
  const left = amount - parts.reduce((a, b) => a + b, 0)
  weights
    .map((w, i) => ({ i, rest: (amount * w) % sum }))
    .sort((a, b) => b.rest - a.rest)
    .slice(0, left)
    .forEach(({ i }) => parts[i]++)
  return parts
}
export function settle(count, items, tip = '0') {
  const rate = cents(tip)
  if (!items.length || !(rate >= 0 && rate <= 10000)) return null
  const costs = Array(count).fill(0),
    paid = Array(count).fill(0)
  for (const { amount, payer, members } of items) {
    const n = cents(amount)
    if (!(n > 0) || !members.length || payer < 0 || payer >= count) return null
    paid[payer] += n
    allocate(
      n,
      members.map(() => 1),
    ).forEach((value, i) => (costs[members[i]] += value))
  }
  const total = paid.reduce((a, b) => a + b, 0)
  const bonus = Math.round((total * rate) / 10000)
  const extras = allocate(bonus, costs)
  paid[items[0].payer] += bonus
  const net = paid.map((n, i) => n - (costs[i] += extras[i]))
  const transfers = []
  while (Math.max(...net) > 0) {
    const to = net.indexOf(Math.max(...net)),
      from = net.indexOf(Math.min(...net))
    const amount = Math.min(net[to], -net[from])
    transfers.push({ from, to, amount })
    net[from] += amount
    net[to] -= amount
  }
  return { total: total + bonus, bonus, costs, paid, transfers }
}
