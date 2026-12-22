import test from 'node:test'
import assert from 'node:assert/strict'
import { stories, openingStory } from '../src/seasons.js'
import { allocate } from '../src/settle.js'

test('Season starts, year boundary and direct links match the four films', () => {
  const months = Array.from({ length: 12 }, (_, i) => stories[openingStory(null, i + 1)].sign)
  assert.deepEqual(months, [
    'muenchen',
    'muenchen',
    'koh-tao',
    'koh-tao',
    'koh-tao',
    'napoli',
    'napoli',
    'napoli',
    'berlin',
    'berlin',
    'berlin',
    'muenchen',
  ])
  for (const [i, s] of stories.entries()) assert.equal(openingStory(s.sign, 12), i)
  assert.equal(openingStory('unknown', 2), 2)
})
test('The four opening bills split correctly, excluding Leo for wine and the boat', () => {
  const amounts = stories.map((s) =>
    allocate(
      s.sum,
      [0, 1, 2, 3].map((i) => Number(s.group.includes(i))),
    ),
  )
  assert.deepEqual(amounts, [
    [1000, 1000, 1000, 1000],
    [600, 600, 0, 600],
    [400, 400, 400, 400],
    [2000, 2000, 0, 2000],
  ])
})
