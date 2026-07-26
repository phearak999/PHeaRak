"use client";

import { useEffect } from "react";
import { setReal } from "@/lib/viewStore";

/**
 * Records genuine interactions for the visitor counter and keeps the shared
 * real-count store up to date. Mounted exactly once (in the root layout) so the
 * two ViewCounter widgets never double-count.
 *
 * Real additions:
 *   - +1 on the first visit of a browser session (sessionStorage-guarded, so a
 *     refresh does not keep adding).
 *   - +1 the first time a DIFFERENT primary nav link or major CTA (Hire me /
 *     Request CV) is clicked in the session. Repeat clicks of the same target
 *     do nothing.
 *   - Capped at MAX_ADDS per session and de-duplicated, so it cannot be spammed.
 *
 * Mode:
 *   - "kv": POST /api/views increments a shared total across all visitors.
 *   - "local": KV is not configured, so additions are kept per-browser in
 *     localStorage. (Comment: local mode is this browser only, not global.)
 */

const MAX_ADDS = 10; // hard cap on real additions per session
const SS_ADDS = "vc_adds"; // session counter of additions made
const SS_TARGETS = "vc_targets"; // session set of unique targets counted
const SS_VISIT = "vc_visited"; // session first-visit flag
const LS_LOCAL_REAL = "vc_real_local"; // per-browser real count (local mode)

export default function ViewTracker() {
  useEffect(() => {
    let mode: "kv" | "local" = "local";
    let disposed = false;

    const readSession = (key: string): number =>
      Number(sessionStorage.getItem(key) || "0");

    const sessionAdds = () => readSession(SS_ADDS);

    const loadTargets = (): Set<string> => {
      try {
        return new Set(JSON.parse(sessionStorage.getItem(SS_TARGETS) || "[]"));
      } catch {
        return new Set();
      }
    };

    const localReal = (): number =>
      Number(localStorage.getItem(LS_LOCAL_REAL) || "0");

    // Add one real interaction, respecting the mode and the per-session cap.
    const addReal = async () => {
      if (sessionAdds() >= MAX_ADDS) return;
      sessionStorage.setItem(SS_ADDS, String(sessionAdds() + 1));

      if (mode === "kv") {
        try {
          const res = await fetch("/api/views", { method: "POST" });
          const data = (await res.json()) as {
            real: number | null;
            mode: string;
          };
          if (data.mode === "kv" && typeof data.real === "number") {
            setReal(data.real);
            return;
          }
          mode = "local"; // server fell back
        } catch {
          mode = "local";
        }
      }

      // Local mode: keep the addition in this browser only.
      const next = localReal() + 1;
      localStorage.setItem(LS_LOCAL_REAL, String(next));
      setReal(next);
    };

    // Which trackable target, if any, this click hit.
    const targetKey = (node: EventTarget | null): string | null => {
      if (!(node instanceof Element)) return null;

      const navLink = node.closest('nav a[href^="#"]');
      if (navLink) return "nav:" + navLink.getAttribute("href");

      const cta = node.closest(".btn-link");
      if (cta) {
        const label = (cta.textContent || "").trim().toLowerCase();
        if (label.includes("hire me")) return "cta:hire";
        if (label.includes("request cv")) return "cta:cv";
      }
      return null;
    };

    const onClick = (event: MouseEvent) => {
      const key = targetKey(event.target);
      if (!key) return;

      const targets = loadTargets();
      if (targets.has(key)) return; // already counted this session

      targets.add(key);
      sessionStorage.setItem(SS_TARGETS, JSON.stringify([...targets]));
      void addReal();
    };

    // Boot: learn the mode and seed the store, then handle the first visit.
    (async () => {
      try {
        const res = await fetch("/api/views");
        const data = (await res.json()) as { real: number; mode: string };
        if (disposed) return;
        mode = data.mode === "kv" ? "kv" : "local";
        setReal(mode === "kv" ? data.real : localReal());
      } catch {
        mode = "local";
        setReal(localReal());
      }

      if (!sessionStorage.getItem(SS_VISIT)) {
        sessionStorage.setItem(SS_VISIT, "1");
        void addReal();
      }
    })();

    document.addEventListener("click", onClick, true);
    return () => {
      disposed = true;
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
