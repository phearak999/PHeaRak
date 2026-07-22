'use client';

/* Typewriter hero effect - types and deletes each role on a loop with a
   blinking accent cursor. React port of the original vanilla-JS typewriter. */
import { useEffect, useRef, useState } from 'react';

const TYPE_SPEED = 70; // ms per character typed
const DELETE_SPEED = 35; // ms per character deleted
const HOLD_FULL = 1600; // pause on a complete word
const HOLD_EMPTY = 350; // pause before the next word

export default function Typing({ roles }: { roles: string[] }) {
  const [text, setText] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!roles.length) return;

    // Respect reduced-motion: show the first role statically, no animation.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(roles[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timer.current = setTimeout(tick, HOLD_FULL);
          return;
        }
        timer.current = setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex -= 1;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length; // loop
          timer.current = setTimeout(tick, HOLD_EMPTY);
          return;
        }
        timer.current = setTimeout(tick, DELETE_SPEED);
      }
    };

    tick();
    return () => clearTimeout(timer.current);
  }, [roles]);

  return (
    <>
      <span className="typed-text" aria-hidden>{text}</span>
      <span className="typed-cursor" aria-hidden />
    </>
  );
}
