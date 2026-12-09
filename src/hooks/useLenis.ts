"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setScrollPosition(top: number) {
  // Reset Lenis's target and velocity as well as the native scroll position.
  // Otherwise its next frame can restore the previous project's scroll depth.
  activeLenis?.scrollTo(top, { immediate: true, force: true });
  window.scrollTo({ top, left: 0, behavior: "instant" as ScrollBehavior });
}

export function scrollToPosition(top: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setScrollPosition(top);
  } else if (activeLenis) {
    activeLenis.scrollTo(top, { duration: 0.9, force: true });
  } else {
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function useLenis() {
  useEffect(() => {
    // Keep native scrolling for touch devices and reduced-motion preferences.
    const smoothScroll = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let dispose = () => {};
    const sync = () => {
      dispose();
      dispose = () => {};
      if (!smoothScroll.matches) return;

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      activeLenis = lenis;
      let frame = 0;

      function raf(time: number) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      }

      frame = requestAnimationFrame(raf);

      dispose = () => {
        cancelAnimationFrame(frame);
        if (activeLenis === lenis) activeLenis = null;
        lenis.destroy();
      };
    };
    sync();
    smoothScroll.addEventListener("change", sync);
    return () => {
      smoothScroll.removeEventListener("change", sync);
      dispose();
    };
  }, []);
}
