"use client";

import { useEffect, useRef, useState } from "react";
import { FaEye } from "react-icons/fa6";
import { computeBaseline } from "@/lib/viewCounterBaseline";
import { getReal, subscribeReal } from "@/lib/viewStore";

/**
 * Visitor counter widget: an eye icon plus BASELINE (seeded, time-based, from
 * lib/viewCounterBaseline) + REAL (genuine interactions, from lib/viewStore).
 *
 * The number is only rendered after mount, so the server and first client
 * render match (no hydration mismatch from render-time clock drift). It updates
 * live every few seconds and tweens gently up when it increases. Width is
 * reserved so there is no layout shift.
 */

const TICK_MS = 3000; // recompute the baseline this often
const TWEEN_MS = 700; // count-up duration when the total rises

function target(): number {
  return computeBaseline(Date.now()) + getReal();
}

export default function ViewCounter({ className }: { className?: string }) {
  const [display, setDisplay] = useState<number | null>(null);
  const displayRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    displayRef.current = display;
  }, [display]);

  useEffect(() => {
    let cancelled = false;

    // Tween the shown value from its current point up to `to`.
    const tweenTo = (to: number) => {
      const from = displayRef.current ?? to;
      if (from === to) {
        setDisplay(to);
        return;
      }
      const start = performance.now();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / TWEEN_MS);
        const eased = 1 - Math.pow(1 - t, 3); // ease-out
        const value = Math.round(from + (to - from) * eased);
        setDisplay(value);
        if (t < 1 && !cancelled) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    };

    // First paint after mount, then keep it live.
    setDisplay(target());
    const interval = setInterval(() => tweenTo(target()), TICK_MS);
    const unsubscribe = subscribeReal(() => tweenTo(target()));

    return () => {
      cancelled = true;
      clearInterval(interval);
      unsubscribe();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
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
