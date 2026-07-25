"use client";

import { useEffect, useState } from "react";
import { hero } from "@/data/content";

const TYPING_SPEED = 65;
const DELETING_SPEED = 30;
const PAUSE_WHEN_COMPLETE = 1600;
const PAUSE_BEFORE_NEXT = 350;

/**
 * Types each role out one character at a time, pauses, deletes it, then moves
 * on to the next one and loops. The blinking cursor is animated in CSS.
 */
export default function Typewriter() {
  const roles = hero.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const doneTyping = !isDeleting && text === currentRole;
    const doneDeleting = isDeleting && text === "";

    const delay = doneTyping
      ? PAUSE_WHEN_COMPLETE
      : doneDeleting
        ? PAUSE_BEFORE_NEXT
        : isDeleting
          ? DELETING_SPEED
          : TYPING_SPEED;

    const timer = setTimeout(() => {
      if (doneTyping) {
        setIsDeleting(true);
        return;
      }

      if (doneDeleting) {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
        return;
      }

      setText(
        currentRole.slice(0, isDeleting ? text.length - 1 : text.length + 1),
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <div className="typewriter" data-aos="fade-left" data-aos-delay="100">
      {/* Block flow, not flex: the prefix, role and cursor are inline so the
          role wraps naturally as one line of text. The trailing space keeps
          "I'm a" separated from the role. */}
      <span className="typewriter-prefix">{hero.typewriterPrefix} </span>
      <span className="typewriter-text">{text}</span>
      {/* Decorative cursor - kept as a <label> so the template CSS applies. */}
      <label aria-hidden="true">|</label>
    </div>
  );
}
