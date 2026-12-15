"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export function ScrollTextReveal() {
  useLayoutEffect(() => {
    const page = document.querySelector("[data-page-content]");
    if (!page || !window.IntersectionObserver) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const pending = new Set<HTMLElement>();
      const running = new Set<() => void>();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          pending.delete(element);
          element.removeAttribute("data-reveal-pending");

          // Keep React-owned links, icons and interactive labels intact.
          const heading = element.tagName !== "P";
          const split = heading && !element.childElementCount
            ? SplitText.create(element, { type: "lines", mask: "lines" })
            : null;
          const delay = document.documentElement.hasAttribute("data-page-transition") ? 0.32 : 0;
          const tween = gsap.from(split?.lines ?? element, {
            opacity: 0,
            ...(heading && { yPercent: 100 }),
            duration: heading ? 0.6 : 0.45,
            delay: delay + (heading ? 0 : 0.1),
            stagger: 0.1,
            ease: heading ? "expo.out" : "power1.out",
            onComplete: () => restore(),
          });
          function restore() {
            running.delete(restore);
            tween.revert();
            split?.revert();
          }
          running.add(restore);
        }
      }, { rootMargin: "0px 0px -5% 0px" });

      page.querySelectorAll<HTMLElement>("h1,h2,h3,p").forEach(element => {
        if (!element.textContent?.trim() || element.closest(
          ".sr-only, [aria-hidden=true], [inert], [data-no-reveal], nav, dialog, button, form, [role=dialog], [data-screen-carousel], #hero"
        )) return;
        element.dataset.revealPending = "";
        pending.add(element);
        observer.observe(element);
      });

      return () => {
        observer.disconnect();
        pending.forEach(element => element.removeAttribute("data-reveal-pending"));
        running.forEach(restore => restore());
      };
    });
    return () => media.revert();
  }, []);

  return null;
}
