"use client";

import { useEffect, useState, type RefObject } from "react";
import { createShaderPixelBudget } from "@/lib/shader-pixel-budget";

export function useShaderPixelBudget(host: RefObject<HTMLElement>, maxPixels: number, enabled: boolean) {
  const [pixels, setPixels] = useState(maxPixels);
  useEffect(() => {
    const element = host.current;
    setPixels(maxPixels);
    if (!element || !enabled) return;
    let frame = 0;
    let visible = false;
    const sample = createShaderPixelBudget(maxPixels, setPixels);
    const tick = (now: number) => {
      sample(now);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [host, maxPixels, enabled]);
  return Math.min(pixels, maxPixels);
}
