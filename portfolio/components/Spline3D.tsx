"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

/**
 * Ambient 3D object behind the hero text.
 *
 * This is decoration on a job-application site, so every failure mode degrades
 * to "render nothing" and the hero looks exactly as it did before. The scene is
 * only fetched when all of these hold:
 *
 *   - the viewport is wide enough to have room for it
 *   - the visitor has not asked for reduced motion
 *   - WebGL actually works in this browser
 *   - the hero is near the viewport (IntersectionObserver)
 *
 * To swap the scene later, change SCENE_URL (and VIEWER_SRC if you move to a
 * newer viewer release). See the README.
 */

const VIEWER_SRC =
  "https://unpkg.com/@splinetool/viewer@1.12.98/build/spline-viewer.js";
const SCENE_URL =
  "https://prod.spline.design/m-03XS3JZ5MtY201/scene.splinecode";

/** Below this width the hero has no spare room, so the scene is skipped. */
const MIN_VIEWPORT_WIDTH = 900;
/** Give up and hide silently if the scene has not painted by now. */
const LOAD_TIMEOUT_MS = 8000;
/** Start fetching slightly before the hero scrolls into view. */
const OBSERVER_MARGIN = "200px";

// React 19 moved the JSX namespace under the `react` module, so the custom
// element is declared there rather than on a global JSX namespace.
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        url?: string;
        loading?: "lazy" | "eager" | "idle";
      };
    }
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

function shouldRender3D() {
  if (window.innerWidth < MIN_VIEWPORT_WIDTH) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return supportsWebGL();
}

export default function Spline3D() {
  /** Passed every capability check and the hero is close enough to matter. */
  const [armed, setArmed] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const viewerRef = useRef<HTMLDivElement | null>(null);

  // Arming happens in an effect, so the server and the first client render both
  // produce nothing. That keeps hydration clean.
  useEffect(() => {
    if (!shouldRender3D()) return;

    const hero = document.getElementById("home");
    if (!hero) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setArmed(true);
        observer.disconnect();
      },
      { rootMargin: OBSERVER_MARGIN },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Once the viewer element exists, wait for the scene to paint. Anything that
  // has not produced a canvas within the timeout is hidden without a message.
  useEffect(() => {
    if (!scriptLoaded || failed) return;

    const host = viewerRef.current;
    if (!host) return;

    let loaded = false;
    const markLoaded = () => {
      loaded = true;
    };

    // The viewer has used more than one event name across releases, so listen
    // for both rather than depending on a single one.
    host.addEventListener("load", markLoaded);
    host.addEventListener("load-complete", markLoaded);

    const timeoutId = window.setTimeout(() => {
      // Fall back to checking for a real canvas: if the scene is visibly
      // running we keep it even when no event we recognise fired.
      const viewer = host.querySelector("spline-viewer");
      const canvas = viewer?.shadowRoot?.querySelector("canvas");
      const painted = Boolean(canvas && canvas.width > 0 && canvas.height > 0);

      if (!loaded && !painted) setFailed(true);
    }, LOAD_TIMEOUT_MS);

    return () => {
      host.removeEventListener("load", markLoaded);
      host.removeEventListener("load-complete", markLoaded);
      window.clearTimeout(timeoutId);
    };
  }, [scriptLoaded, failed]);

  // Belt and braces for the watermark: the CSS ::part(logo) rule handles current
  // builds, this removes the node outright if a build ships it differently.
  useEffect(() => {
    if (!scriptLoaded) return;

    const strip = () => {
      const viewer = viewerRef.current?.querySelector("spline-viewer");
      viewer?.shadowRoot?.querySelector("#logo")?.remove();
    };

    strip();
    const timeoutId = window.setTimeout(strip, 1500);
    return () => window.clearTimeout(timeoutId);
  }, [scriptLoaded]);

  if (!armed || failed) return null;

  return (
    <>
      {/* The viewer build is an ES module (it ends in an `export` statement).
          Loaded as a classic script the browser still fires `load` while the
          parse silently fails, so the custom element never registers - hence
          type="module". */}
      <Script
        src={VIEWER_SRC}
        type="module"
        strategy="lazyOnload"
        onLoad={() => setScriptLoaded(true)}
        onError={() => setFailed(true)}
      />

      {scriptLoaded ? (
        <div className="hero-3d" ref={viewerRef} aria-hidden="true">
          <spline-viewer url={SCENE_URL} loading="lazy" />
        </div>
      ) : null}
    </>
  );
}
