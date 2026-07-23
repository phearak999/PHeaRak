"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/data/content";

/**
 * The percent bars. Rendered at 0% on the server and filled once the block
 * scrolls into view, so the widths animate instead of appearing complete.
 */
export default function SkillBars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="boxes" ref={containerRef}>
      {skills.items.map((skill, index) => (
        <div
          className="box"
          key={skill.name}
          data-aos="fade-left"
          data-aos-delay={String(index * 50)}
        >
          <div className="topic">{skill.name}</div>
          <div className="per">{skill.percent}%</div>
          <div className="bar">
            <span style={{ width: filled ? `${skill.percent}%` : "0%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
