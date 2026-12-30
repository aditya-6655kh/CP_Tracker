const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Current and longest runs of consecutive UTC days (YYYY-MM-DD). The current
 * run may end yesterday: a streak is not lost until today is over.
 */
export function computeStreak(
  activeDates: Iterable<string>,
  now = new Date(),
): { current: number; max: number } {
  const active = new Set(activeDates);
  const isActive = (time: number) =>
    active.has(new Date(time).toISOString().slice(0, 10));

  let max = 0;
  let run = 0;
  let previous: number | null = null;
  for (const date of [...active].sort()) {
    const time = Date.parse(date);
    run = previous !== null && time - previous === DAY_MS ? run + 1 : 1;
    max = Math.max(max, run);
    previous = time;
  }

  const today = Math.floor(now.getTime() / DAY_MS) * DAY_MS;
  let current = 0;
  let cursor = isActive(today) ? today : today - DAY_MS;
  while (isActive(cursor)) {
    current++;
    cursor -= DAY_MS;
  }

  return { current, max };
}
