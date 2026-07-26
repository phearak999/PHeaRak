/**
 * Time-based baseline for the visitor counter.
 *
 * The number shown by the widget is:  BASELINE (this file) + REAL interactions.
 * The BASELINE is a deterministic, seeded, always-growing function of the
 * current time - every visitor sees the same value at the same moment, it never
 * goes down, and it ticks up at uneven times so it feels alive. No storage, no
 * network: it is computed purely from the clock.
 *
 * Two knobs:
 *   LAUNCH_DATE  - when the count starts from zero. Change this to re-anchor.
 *   YEARLY_TOTAL - how much the baseline grows over the first 365 days
 *                  (exactly this much at day 365; averages ~10/day at 3690).
 *
 * How the shape is built:
 *   - Each day gets a seeded weight (varied by day AND week, so no two weeks
 *     share a pattern), skewed so the daily average lands near YEARLY_TOTAL/365.
 *   - The cumulative is rescaled so it hits exactly YEARLY_TOTAL at day 365, and
 *     keeps growing in the same style afterwards (it never stops or resets).
 *   - Within a day, that day's increment is spread over 24 seeded hours and
 *     interpolated smoothly, so the number rises at uneven times, not all at once.
 */

// TODO: set this to your real launch date if it differs.
export const LAUNCH_DATE = Date.UTC(2026, 0, 1, 0, 0, 0); // 2026-01-01T00:00:00Z
export const YEARLY_TOTAL = 3690;

const DAY_MS = 86_400_000;
const YEAR_DAYS = 365;

/** mulberry32: one stable pseudo-random float in [0, 1) for an integer seed. */
function mulberry32(seed: number): number {
  let a = seed | 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Hash any integer parts into one seed, then draw a float in [0, 1). */
function seeded(...parts: number[]): number {
  let h = 0x9e3779b9;
  for (const p of parts) h = (Math.imul(h ^ (p | 0), 0x85ebca6b) | 0) >>> 0;
  return mulberry32(h);
}

/**
 * Weight for a given day, varied by day and by week so weekly shapes differ.
 * Skewed toward the high end (r^5) so the mean sits near YEARLY_TOTAL/365 while
 * values still range believably (~1 to 12).
 */
function dayWeight(day: number): number {
  const week = Math.floor(day / 7);
  const r = seeded(day + 1, week * 7919 + 13);
  return 12 - 11 * Math.pow(r, 5); // (1, 12], mean ~10.2
}

// The first-year weight sum is constant; cache it so the rescale is stable.
let cachedYearSum: number | null = null;
function yearSum(): number {
  if (cachedYearSum === null) {
    let s = 0;
    for (let d = 0; d < YEAR_DAYS; d++) s += dayWeight(d);
    cachedYearSum = s;
  }
  return cachedYearSum;
}

/** Sum of daily weights for days [0, n). */
function weightSum(n: number): number {
  let s = 0;
  for (let d = 0; d < n; d++) s += dayWeight(d);
  return s;
}

/**
 * Cumulative baseline at the START of day n. Rescaled so day 365 is exactly
 * YEARLY_TOTAL; grows in the same style beyond a year. Monotonic.
 */
function cumulativeAtDay(n: number): number {
  if (n <= 0) return 0;
  return Math.round((YEARLY_TOTAL * weightSum(n)) / yearSum());
}

/** Positive, per-hour seeded weight for spreading a day's increment. */
function hourWeight(day: number, hour: number): number {
  return 0.4 + seeded(day + 1, hour * 131 + 7);
}

/**
 * The baseline value at a given timestamp. Same input -> same output on server
 * and client (guard against render-time clock drift by showing it after mount).
 */
export function computeBaseline(nowMs: number): number {
  if (nowMs <= LAUNCH_DATE) return 0;

  const days = (nowMs - LAUNCH_DATE) / DAY_MS;
  const dInt = Math.floor(days);

  const startC = cumulativeAtDay(dInt);
  const dayInc = cumulativeAtDay(dInt + 1) - startC;
  if (dayInc <= 0) return startC;

  // Distribute this day's increment across 24 seeded hours, interpolating
  // smoothly within the current hour so the rise is uneven but continuous.
  const hourFloat = (days - dInt) * 24; // [0, 24)
  const hFloor = Math.floor(hourFloat);
  const minuteFrac = hourFloat - hFloor;

  const weights: number[] = [];
  let total = 0;
  for (let h = 0; h < 24; h++) {
    const w = hourWeight(dInt, h);
    weights.push(w);
    total += w;
  }

  let acc = 0;
  for (let h = 0; h < hFloor; h++) acc += weights[h];
  acc += weights[hFloor] * minuteFrac;

  return Math.floor(startC + dayInc * (acc / total));
}
