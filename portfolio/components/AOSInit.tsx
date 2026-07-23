"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/**
 * Initialises the AOS scroll-animation library once on the client.
 * Every `data-aos` attribute in the tree is picked up from here.
 */
export default function AOSInit() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    // Images and fonts settling can shift offsets, so recalculate once ready.
    AOS.refresh();
  }, []);

  return null;
}
