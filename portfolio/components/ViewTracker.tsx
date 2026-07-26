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
 *   - Every CLICKS_PER_ADD-th qualifying click adds +1. A qualifying click is a
 *     primary nav link or a major CTA (Hire me / Request CV); repeat clicks of
 *     the same target DO count toward the tally. A running clickTally is kept in
 *     sessionStorage, so clicks 1 and 2 add nothing, click 3 adds +1, and the
 *     remainder survives reloads/soft navigation (2 clicks now + 1 later still
 *     earns the +1 on the 3rd). Only every 3rd click hits the API.
 *   - Capped at MAX_ADDS earned additions per session, so it cannot be spammed.
 *
 * Mode:
 *   - "kv": POST /api/views increments a shared total across all visitors.
 *   - "local": KV is not configured, so additions are kept per-browser in
 *     localStorage. (Comment: local mode is this browser only, not global.)
 */

const MAX_ADDS = 10; // hard cap on real additions per session
const CLICKS_PER_ADD = 3; // every Nth qualifying click earns +1
const SS_ADDS = "vc_adds"; // session counter of additions made
const SS_TALLY = "vc_tally"; // running count of qualifying clicks this session
const SS_VISIT = "vc_visited"; // session first-visit flag
const LS_LOCAL_REAL = "vc_real_local"; // per-browser real count (local mode)

export default function ViewTracker() {
  useEffect(() => {
    let mode: "kv" | "local" = "local";
    let disposed = false;

    const readSession = (key: string): number =>
      Number(sessionStorage.getItem(key) || "0");

    const sessionAdds = () => readSession(SS_ADDS);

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
      // Any nav link or major CTA qualifies, repeat clicks included.
      if (!targetKey(event.target)) return;

      // Tally every qualifying click; the counter earns +1 only when the tally
      // reaches a multiple of CLICKS_PER_ADD. The remainder persists across
      // reloads/soft navigation because it lives in sessionStorage.
      const tally = readSession(SS_TALLY) + 1;
      sessionStorage.setItem(SS_TALLY, String(tally));

      if (tally % CLICKS_PER_ADD === 0) void addReal();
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
