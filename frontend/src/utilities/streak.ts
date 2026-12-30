import type { CodeforcesActivityDay } from "../types";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Consecutive UTC days with activity on any of the given platforms. The streak
 * may end yesterday: it is not lost until today is over.
 */
export function combinedCurrentStreak(
  activities: CodeforcesActivityDay[][],
  now = Date.now(),
): number {
  const active = new Set(
    activities.flat().filter(day => day.count > 0).map(day => day.date),
  );
  const isActive = (time: number) =>
    active.has(new Date(time).toISOString().slice(0, 10));

  const today = Math.floor(now / DAY_MS) * DAY_MS;
  let streak = 0;
  let cursor = isActive(today) ? today : today - DAY_MS;
  while (isActive(cursor)) {
    streak++;
    cursor -= DAY_MS;
  }
  return streak;
}
