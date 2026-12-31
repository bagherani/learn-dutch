import assert from 'node:assert/strict'
import { test } from 'node:test'
import { emptyProgress, mergeProgress, validProgress } from '../app/utils/progress.ts'

test('progress validation rejects unknown IDs and malformed imported data', () => {
  const progress = emptyProgress()
  assert.ok(validProgress(progress))
  assert.ok(!validProgress({ ...progress, saved: ['not-a-phrase'] }))
  assert.ok(!validProgress({ ...progress, reviews: { 'not-a-phrase': { level: 0, due: 1 } } }))
  assert.ok(!validProgress({ ...progress, visits: { unknown: 1 } }))
  assert.ok(!validProgress({ ...progress, unexpected: true }))
})

test('merging two devices preserves distinct progress and prefers the newer settings', () => {
  const local = {
    ...emptyProgress(),
    persian: true,
    saved: ['coffee-1'],
    completed: ['greeting-1'],
    visits: { cafe: 2 },
    reviews: { 'coffee-1': { level: 1, due: 20 } },
    lastDay: 10,
    streak: 3,
  }
  const remote = {
    ...emptyProgress(),
    theme: 'dark',
    saved: ['coffee-2'],
    completed: ['greeting-2'],
    visits: { cafe: 4 },
    reviews: { 'coffee-1': { level: 2, due: 30 } },
    lastDay: 11,
    streak: 4,
  }
  const merged = mergeProgress(local, remote, true)
  assert.deepEqual(merged.saved, ['coffee-2', 'coffee-1'])
  assert.deepEqual(merged.completed, ['greeting-2', 'greeting-1'])
  assert.deepEqual(merged.visits, { cafe: 4 })
  assert.deepEqual(merged.reviews['coffee-1'], { level: 2, due: 30 })
  assert.equal(merged.persian, true)
  assert.equal(merged.theme, 'dark')
  assert.equal(merged.lastDay, 11)
  assert.equal(merged.streak, 4)
  assert.equal(mergeProgress(local, remote, false).persian, false)
})
