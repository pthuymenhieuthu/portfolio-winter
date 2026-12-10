"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { createContext, useContext, useEffect, useState } from "react";
import { usePageTransitionActive } from "@/lib/page-transition";
import { cn } from "@/lib/utils";

const ImageRippleSurface = dynamic(
  () => import("./image-ripple-surface").then((module) => module.ImageRippleSurface),
  { ssr: false }
);

export const HeroRippleContext = createContext(true);
export const HeroRippleOpacityContext = createContext<MotionValue<number> | null>(
  null
);

function MotionRippleLayer({
  src,
  opacityMotion,
}: {
  src: string;
  opacityMotion: MotionValue<number>;
}) {
  const [mounted, setMounted] = useState(() => opacityMotion.get() > 0.01);

  useMotionValueEvent(opacityMotion, "change", (value) => {
    const active = value > 0.01;
    setMounted((prev) => (prev === active ? prev : active));
  });

  if (!mounted) return null;

  return (
    <motion.div
      style={{ opacity: opacityMotion }}
      className="absolute inset-0 will-change-[opacity]"
    >
      <ImageRippleSurface key={src} src={src} />
    </motion.div>
  );
}

export function ProjectMockupBackground({
  src,
  alt = "",
  rippleActive,
}: {
  src: string;
  alt?: string;
  rippleActive?: boolean;
}) {
  const contextRipple = useContext(HeroRippleContext);
  const opacityMotion = useContext(HeroRippleOpacityContext);
  const allowRipple = rippleActive ?? contextRipple;
  const [interactive, setInteractive] = useState(false);
  const transitionActive = usePageTransitionActive();

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionPref = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (transitionActive) return;
    let available: boolean | undefined;
    const sync = () => {
      if (!pointer.matches || motionPref.matches) {
        setInteractive(false);
        return;
      }
      if (available === undefined) {
        const gl = document.createElement("canvas").getContext("webgl2");
        available = Boolean(gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      setInteractive(available);
    };
    sync();
    pointer.addEventListener("change", sync);
    motionPref.addEventListener("change", sync);
    return () => {
      pointer.removeEventListener("change", sync);
      motionPref.removeEventListener("change", sync);
    };
  }, [transitionActive]);

  return (
    <div aria-hidden="true" className="absolute inset-0 select-none overflow-hidden bg-[#eef3f8]">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        unoptimized
        draggable={false}
        sizes="100vw"
        className="object-cover object-center"
      />
      {interactive && !transitionActive &&
        (opacityMotion ? (
          <MotionRippleLayer src={src} opacityMotion={opacityMotion} />
        ) : (
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-300",
              allowRipple ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            {allowRipple && <ImageRippleSurface key={src} src={src} />}
          </div>
        ))}
    </div>
  );
}

export function AffinaMockupHero() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[#e9f5ff]">
      <ProjectMockupBackground src="/assets/project-thumbnails/affina-pink-meadow-en.webp" />
    </div>
  );
}
