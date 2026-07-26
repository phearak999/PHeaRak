"use client";

import { useEffect, useRef, useState } from "react";
import { FaEye } from "react-icons/fa6";
import { computeBaseline } from "@/lib/viewCounterBaseline";
import { getReal } from "@/lib/viewStore";

/**
 * Visitor counter widget: an eye icon plus BASELINE (seeded, time-based, from
 * lib/viewCounterBaseline) + REAL (genuine interactions, from lib/viewStore).
 *
 * The number is only rendered after mount, so the server and first client
 * render match (no hydration mismatch from render-time clock drift). A short
 * interval polls the live target and eases the shown value toward it, so the
 * baseline ticks on its own and real additions count up gently. It only
 * re-renders when the rounded value actually changes. A timer (not rAF) is used
 * so it keeps working even when the tab is backgrounded. Width is reserved (CSS)
 * so there is no layout shift.
 */

// How often the shown value steps toward the target, and how long a jump takes
// to count up. Baseline drift (<=1) snaps rather than crawling.
const STEP_MS = 80;
const EASE_MS = 600;

function target(): number {
  return computeBaseline(Date.now()) + getReal();
}

export default function ViewCounter({ className }: { className?: string }) {
  const [display, setDisplay] = useState<number | null>(null);
  const shownRef = useRef<number>(0);

  useEffect(() => {
    // Start at the true target so the first paint is correct (no long count-up
    // from zero); later increases ease in.
    shownRef.current = target();
    setDisplay(Math.round(shownRef.current));

    let last = performance.now();

    const id = setInterval(() => {
      const now = performance.now();
      const to = target();
      const from = shownRef.current;
      const dt = now - last;
      last = now;

      const next =
        Math.abs(to - from) < 0.5
          ? to
          : from + (to - from) * Math.min(1, dt / EASE_MS);
      shownRef.current = next;

      const rounded = Math.round(next);
      setDisplay((prev) => (prev === rounded ? prev : rounded));
    }, STEP_MS);

    return () => clearInterval(id);
  }, []);

  const label =
    display === null ? "Total page views" : `Total page views: ${display}`;

  return (
    <span
      className={className ? `view-counter ${className}` : "view-counter"}
      aria-label={label}
      title="Total page views"
    >
      <FaEye aria-hidden="true" />
      <span className="view-counter-num">
        {display === null ? "" : display.toLocaleString("en-US")}
      </span>
    </span>
  );
}
