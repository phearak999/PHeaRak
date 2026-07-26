"use client";

import { useCallback, useEffect, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { navLinks, site } from "@/data/content";
import ViewCounter from "./ViewCounter";

/**
 * Replaces the template's `hamburg()` / `cancel()` inline handlers with React
 * state, and highlights the nav link for whichever section is on screen.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(navLinks[0].id);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Active link on scroll.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const onScreen = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (onScreen) setActiveId(onScreen.target.id);
      },
      // Narrow band across the middle of the viewport, so the highlighted
      // link is whichever section the reader is actually looking at.
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <nav>
      <div className="nav-container">
        <div className="logo">
          <a href="#home" aria-label={`${site.name} - back to top`}>
            {site.logo.first}
            <span>{site.logo.accent}</span>
          </a>
        </div>

        <div className="links">
          {navLinks.map((link) => (
            <div className="link" key={link.id}>
              <a
                href={`#${link.id}`}
                className={activeId === link.id ? "active" : undefined}
                aria-current={activeId === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
            </div>
          ))}

          <ViewCounter className="view-counter-nav" />
        </div>

        <button
          type="button"
          className="hamburg"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <FaBars aria-hidden="true" />
        </button>
      </div>

      <div
        className={menuOpen ? "dropdown active" : "dropdown"}
        id="mobile-menu"
        aria-hidden={!menuOpen}
      >
        <div className="links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeId === link.id ? "active" : undefined}
              onClick={closeMenu}
              tabIndex={menuOpen ? undefined : -1}
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            className="cancel"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? undefined : -1}
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>
      </div>
    </nav>
  );
}
