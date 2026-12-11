/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./affina-legacy-web-preview.module.css";

export function AffinaLegacyWebPreview() {
  const viewport = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLImageElement>(null);
  const animation = useRef<Animation | null>(null);
  const updatePlayback = useRef<() => void>(() => {});
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const container = viewport.current;
    const image = artwork.current;
    if (!container || !image) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden && !pausedRef.current && !reduced.matches) animation.current?.play();
      else animation.current?.pause();
    };
    updatePlayback.current = syncPlayback;
    const buildAnimation = () => {
      animation.current?.cancel();
      animation.current = null;
      setReducedMotion(reduced.matches);
      if (reduced.matches) return;
      const distance = Math.max(0, image.offsetHeight - container.clientHeight);
      if (!distance) return;
      animation.current = image.animate([
        { transform: "translateY(0)", offset: 0 },
        { transform: "translateY(0)", offset: .06 },
        { transform: `translateY(-${distance}px)`, offset: .94 },
        { transform: `translateY(-${distance}px)`, offset: 1 },
      ], {
        duration: ((distance / 42 + 4) * 1000) / 7.2,
        iterations: Infinity,
        direction: "normal",
        easing: "linear",
      });
      // Start at the top and stay there until the desktop is in view.
      animation.current.pause();
      animation.current.currentTime = 0;
      syncPlayback();
    };
    const resize = new ResizeObserver(buildAnimation);
    resize.observe(container);
    resize.observe(image);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .35;
      syncPlayback();
    }, { threshold: [0, .35] });
    observer.observe(container);
    image.addEventListener("load", buildAnimation);
    document.addEventListener("visibilitychange", syncPlayback);
    reduced.addEventListener("change", buildAnimation);
    buildAnimation();
    return () => {
      resize.disconnect();
      observer.disconnect();
      animation.current?.cancel();
      animation.current = null;
      updatePlayback.current = () => {};
      image.removeEventListener("load", buildAnimation);
      document.removeEventListener("visibilitychange", syncPlayback);
      reduced.removeEventListener("change", buildAnimation);
    };
  }, []);

  return <div ref={viewport} className={styles.viewport} data-affina-website-preview
    tabIndex={reducedMotion ? 0 : undefined} role={reducedMotion ? "region" : undefined}
    aria-label={reducedMotion ? "Scroll the original Affina website design" : undefined} data-lenis-prevent={reducedMotion ? "" : undefined}>
    <img ref={artwork} className={styles.artwork} src="/assets/affina/brand-rebuild/affina-website-original.webp" width={1180} height={4096} alt="Affina website design from the original Figma artwork" loading="lazy"/>
    {!reducedMotion && <button type="button" className={styles.playback} aria-label={paused ? "Play website animation" : "Pause website animation"}
      onClick={() => {
        pausedRef.current = !pausedRef.current;
        setPaused(pausedRef.current);
        updatePlayback.current();
      }}>
      {paused ? <Play size={16} aria-hidden="true"/> : <Pause size={16} aria-hidden="true"/>}
    </button>}
  </div>;
}
