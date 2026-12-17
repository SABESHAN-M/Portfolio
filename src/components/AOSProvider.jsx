"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/**
 * Initializes Animate On Scroll (AOS) for inner section elements while section containers
 * perform continuous scroll-linked zoom transitions.
 */
export default function AOSProvider() {
  useEffect(() => {
    AOS.init({
      duration: 250,
      easing: "ease-out-cubic",
      offset: 60,
      delay: 0,
      once: true,
      disable: () =>
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    const timer = window.setTimeout(() => {
      AOS.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
