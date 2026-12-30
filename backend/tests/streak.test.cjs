require('./register-typescript.cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { computeStreak } = require('../src/lib/streak.ts');
const now = new Date('2026-12-30T16:00:00Z');

test('a long past run is the max streak, not the current one', () => {
  assert.deepEqual(computeStreak(['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-30'], now), { current: 1, max: 3 });
});
test('a streak ending yesterday is still current; one ending earlier is not', () => {
  assert.deepEqual(computeStreak(['2026-12-29', '2026-12-28'], now), { current: 2, max: 2 });
  assert.deepEqual(computeStreak(['2026-12-28', '2026-12-27'], now), { current: 0, max: 2 });
});
test('runs continue across a year boundary', () => {
  assert.deepEqual(computeStreak(['2026-12-31', '2027-01-01'], new Date('2027-01-01T01:00:00Z')), { current: 2, max: 2 });
});
test('no activity has no streak', () => {
  assert.deepEqual(computeStreak([], now), { current: 0, max: 0 });
});
