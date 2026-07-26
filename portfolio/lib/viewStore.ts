/**
 * Tiny shared store for the REAL view count (genuine interactions), so the two
 * ViewCounter widgets (header + footer) and the single ViewTracker all stay in
 * sync in the browser without prop drilling. The baseline half is computed
 * independently by each widget from the clock; only this real half is shared.
 */

let real = 0;
const listeners = new Set<(value: number) => void>();

export function getReal(): number {
  return real;
}

export function setReal(value: number): void {
  if (value === real) return;
  real = value;
  listeners.forEach((fn) => fn(real));
}

export function subscribeReal(fn: (value: number) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
