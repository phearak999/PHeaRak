/**
 * The @splinetool/runtime logs a benign `Missing property` error when a scene
 * contains a sound or interaction event whose target asset is missing (it is
 * raised inside the runtime's audio/interaction timeline builder, caught, and
 * console.error'd - the scene still loads and animates normally). On this site
 * it comes from the robot scene's data.
 *
 * It is dev-only noise: it trips the Next.js dev overlay ("1 Issue") but does
 * not exist in a production build and never affects what a visitor sees. The
 * real fix is in the Spline editor - remove or relink that broken event on the
 * scene - which is outside the code.
 *
 * The runtime logs it as the exact bare string "Missing property" (verified at
 * runtime - not an Error object). Nothing in React, Next or this app logs that
 * exact string, so matching it precisely cannot hide a genuine app error. This
 * also matches the Error form defensively in case a build logs it that way.
 * Returns a restore function for React's effect cleanup.
 */

const SPLINE_NOISE = "Missing property";

export default function silenceSplineNoise(): () => void {
  if (typeof window === "undefined") return () => {};

  const original = console.error;

  console.error = (...args: unknown[]) => {
    const first = args[0];
    const isSplineNoise =
      first === SPLINE_NOISE ||
      (first instanceof Error && first.message === SPLINE_NOISE);

    if (isSplineNoise) return;
    original.apply(console, args);
  };

  return () => {
    console.error = original;
  };
}
