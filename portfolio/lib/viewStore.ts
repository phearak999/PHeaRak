/**
 * Tiny shared store for the REAL view count (genuine interactions), so the two
 * ViewCounter widgets (header + footer) and the single ViewTracker all stay in
 * sync in the browser without prop drilling. The baseline half is computed
 * independently by each widget from the clock; only this real half is shared.
 *
 * State is anchored on globalThis so it is a true singleton even if the bundler
 * evaluates this module in more than one client chunk - every importer reads and
 * writes the same value. The widgets poll getReal() on their animation frame, so
 * no subscription is needed.
 */

interface ViewState {
  real: number;
}

const globalRef = globalThis as typeof globalThis & {
  __phearakViewStore?: ViewState;
};

const state: ViewState =
  globalRef.__phearakViewStore ??
  (globalRef.__phearakViewStore = { real: 0 });

export function getReal(): number {
  return state.real;
}

export function setReal(value: number): void {
  state.real = value;
}
