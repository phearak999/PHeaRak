"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import silenceSplineNoise from "@/lib/silenceSplineNoise";

/**
 * Owns the two ambient 3D scenes in the hero and the rules that keep them from
 * costing a visitor anything.
 *
 * Two WebGL canvases is a lot for a portfolio, so they are gated hard: nothing
 * is fetched unless the viewport is genuinely wide, motion is welcome, WebGL
 * works, and the hero is actually near the viewport. They then load one at a
 * time - robot first, brain only once the robot has settled - so they never
 * compete for bandwidth or GPU.
 *
 * To swap a scene, change the URLs below. See the README.
 */

// Loaded only in the browser: no SSR pass, so no hydration mismatch and no
// WebGL bundle in the server render.
const SplineScene = dynamic(() => import("./SplineScene"), { ssr: false });

const ROBOT_SCENE =
  "https://prod.spline.design/m-03XS3JZ5MtY201/scene.splinecode";
const BRAIN_SCENE =
  "https://prod.spline.design/IIS535-bBgh5p3Ag/scene.splinecode";

/** Below this the hero is text only - see the matching CSS breakpoint. */
const MIN_VIEWPORT_WIDTH = 1100;
/** Start fetching just before the hero scrolls into view. */
const OBSERVER_MARGIN = "200px";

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

export default function HeroScenes() {
  const [armed, setArmed] = useState(false);
  const [robotSettled, setRobotSettled] = useState(false);

  // Drop the runtime's benign "Missing property" log while the hero is mounted.
  // See lib/silenceSplineNoise for exactly what and why.
  useEffect(() => silenceSplineNoise(), []);

  // Arming in an effect means the server render and the first client render
  // both produce nothing, which keeps hydration clean.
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

  if (!armed) return null;

  return (
    <>
      <SplineScene
        scene={ROBOT_SCENE}
        className="hero-3d hero-3d-left"
        onSettled={() => setRobotSettled(true)}
      />

      {robotSettled ? (
        <SplineScene scene={BRAIN_SCENE} className="hero-3d hero-3d-right" />
      ) : null}
    </>
  );
}
