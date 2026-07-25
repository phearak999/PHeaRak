"use client";

import Spline from "@splinetool/react-spline";
import { useEffect, useRef, useState } from "react";

/** Give up on a scene that has not painted by now and hide it silently. */
const LOAD_TIMEOUT_MS = 8000;

interface SplineSceneProps {
  scene: string;
  /** Wrapper class controlling position and size, e.g. "hero-3d hero-3d-right". */
  className: string;
  /**
   * Fired once the scene has either loaded or given up, so the caller can start
   * the next one. Always fires exactly once, so a failed scene never stalls the
   * queue behind it.
   */
  onSettled?: () => void;
}

/**
 * One Spline scene, rendered as pure decoration behind the hero copy.
 *
 * Every failure mode ends in "render nothing": a scene that errors or takes too
 * long is unmounted rather than left as a broken box.
 */
export default function SplineScene({
  scene,
  className,
  onSettled,
}: SplineSceneProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const settledRef = useRef(false);

  const settle = () => {
    if (settledRef.current) return;
    settledRef.current = true;
    onSettled?.();
  };

  useEffect(() => {
    if (loaded) return;

    const timeoutId = window.setTimeout(() => {
      setFailed(true);
      settle();
    }, LOAD_TIMEOUT_MS);

    return () => window.clearTimeout(timeoutId);
    // `settle` is stable enough for this - it only guards a ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  if (failed) return null;

  return (
    <div className={className} aria-hidden="true">
      <Spline
        scene={scene}
        onLoad={() => {
          setLoaded(true);
          settle();
        }}
        onError={() => {
          setFailed(true);
          settle();
        }}
      />
    </div>
  );
}
