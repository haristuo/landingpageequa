export const friends = ['Mia', 'Ben', 'Liv', 'Leo', 'Ada']

export function dinnerItems() {
  return [
    {
      title: ['Antipasti & Wasser', 'Antipasti & water'],
      amount: '32.40',
      payer: 0,
      members: [0, 1, 2, 3, 4, 5],
    },
    { title: ['2 × Pizza', '2 × Pizza'], amount: '25.80', payer: 0, members: [0, 1] },
    { title: ['4 × Pasta', '4 × Pasta'], amount: '79.60', payer: 0, members: [2, 3, 4, 5] },
    { title: ['Rotwein', 'Red wine'], amount: '49.50', payer: 0, members: [0, 2, 3, 4] },
    { title: ['Tiramisu', 'Tiramisu'], amount: '9.50', payer: 0, members: [1, 5] },
  ]
}
