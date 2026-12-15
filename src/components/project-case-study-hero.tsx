"use client";

import { ExternalLink, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import {
  HeroRippleContext,
  HeroRippleOpacityContext,
  ProjectMockupBackground,
} from "@/components/affina-mockup-hero";
import { useCaseStudyUiRules } from "@/components/case-study-ui-rules-provider";
import { Icons } from "@/components/icons";

export type ProjectHeroLink = {
  href: string;
  label: string;
  icon?: "website" | "behance" | "appstore" | "googleplay" | "link";
  emoji?: string;
};

type ProjectCaseStudyHeroProps = {
  id: string;
  title: string;
  titleLines?: readonly [string, string];
  role?: string;
  scope?: string;
  status?: string;
  outcome?: string;
  colors?: string[];
  links?: readonly ProjectHeroLink[];
  previousPart?: Pick<ProjectHeroLink, "href" | "label">;
  delay?: number;
  summary?: React.ReactNode;
  summaryLines?: readonly string[];
  background?: React.ReactNode;
  backgroundSrc?: string;
  posterSrc?: string;
  appearance?: "dark" | "light";
  desktopTitleSize?: number;
  glassTone?: "blue" | "silver";
  alignHeroContent?: boolean;
  metadataWidth?: "standard" | "wide";
};

function LinkIcon({ icon }: { icon: ProjectHeroLink["icon"] }) {
  const className = "size-4 shrink-0";

  if (icon === "behance") return <Icons.behance aria-hidden="true" className={className} />;
  if (icon === "appstore") return <Icons.appstore aria-hidden="true" className={className} />;
  if (icon === "googleplay") return <Play aria-hidden="true" className={`${className} fill-current`} />;
  if (icon === "link") return <ExternalLink aria-hidden="true" className={className} />;
  return <Icons.globe aria-hidden="true" className={className} />;
}

export function ProjectCaseStudyHero({
  id,
  title,
  role,
  scope,
  status,
  outcome,
  summary,
  summaryLines,
  background,
  backgroundSrc,
  posterSrc,
  links = [],
  previousPart,
}: ProjectCaseStudyHeroProps) {
  const { rules } = useCaseStudyUiRules();
  const reduceMotion = useReducedMotion();
  const hasBackground = Boolean(background || backgroundSrc);
  const isAnimated = Boolean(backgroundSrc?.match(/\.gif(?:[?#]|$)/i));
  const mediaSrc =
    isAnimated && !reduceMotion ? backgroundSrc : posterSrc || backgroundSrc;

  const runwayRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState<{
    fullW: number;
    fullH: number;
    targetW: number;
    targetScale: number;
    scaledH: number;
    topMargin: number;
    shrinkScroll: number;
    deadSpace: number;
  } | null>(null);

  useLayoutEffect(() => {
    if (!hasBackground) return;

    const measure = () => {
      const runway = runwayRef.current;
      const targetBox = measureRef.current;
      if (!runway || !targetBox) return;

      const fullW = runway.clientWidth || window.innerWidth;
      const fullH = Math.max(
        440,
        Math.round(window.innerHeight * (rules.heroInitialHeightVh / 100))
      );
      const targetW = Math.min(
        fullW,
        targetBox.clientWidth || Math.min(fullW - 40, 680)
      );
      const targetScale = fullW > 0 ? Math.min(1, targetW / fullW) : 1;
      const scaledH = Math.round(fullH * targetScale);
      const topMargin = Math.min(
        rules.heroTopMarginPx,
        Math.max(48, fullH - scaledH - 24)
      );
      const deadSpace = Math.max(0, fullH - topMargin - scaledH);
      const shrinkScroll = Math.max(rules.heroShrinkScrollPx, deadSpace + 24);

      setGeometry({
        fullW,
        fullH,
        targetW,
        targetScale,
        scaledH,
        topMargin,
        shrinkScroll,
        deadSpace,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (runwayRef.current) observer.observe(runwayRef.current);
    if (measureRef.current) observer.observe(measureRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [
    hasBackground,
    rules.contentSpan,
    rules.tabletContentSpan,
    rules.gridColumns,
    rules.gridGutter,
    rules.gridMaxWidth,
    rules.gridMarginDesktop,
    rules.gridMarginMobile,
    rules.heroInitialHeightVh,
    rules.heroTopMarginPx,
    rules.heroShrinkScrollPx,
  ]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.3,
    restDelta: 0.001,
  });

  const targetScale = geometry?.targetScale ?? 1;
  const topMargin = geometry?.topMargin ?? rules.heroTopMarginPx;

  const scale = useTransform(smoothProgress, [0, 1], [1, targetScale]);
  const y = useTransform(smoothProgress, [0, 1], [0, topMargin]);
  const borderRadius = useTransform(
    smoothProgress,
    [0, 1],
    [
      rules.heroInitialRadiusPx,
      targetScale > 0 ? rules.heroShrunkRadiusPx / targetScale : rules.heroShrunkRadiusPx,
    ]
  );
  const borderOpacity = useTransform(smoothProgress, [0, 0.25, 1], [0, 0.5, 1]);
  const rippleThreshold = Math.max(0.06, rules.heroDisableRippleThreshold);
  const rippleOpacity = useTransform(smoothProgress, [0, rippleThreshold], [1, 0]);
  const titleOpacity = useTransform(smoothProgress, [0.3, 0.92], [0.2, 1]);
  const titleY = useTransform(smoothProgress, [0.3, 1], [18, 0]);

  const metaItems = [
    ["Role", role],
    ["Scope", scope],
    ["Status", status],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  const hasMetadata = metaItems.length > 0 || Boolean(outcome);

  const runwayStyle =
    reduceMotion
      ? {
          height: geometry
            ? `${geometry.topMargin + geometry.scaledH}px`
            : "auto",
          paddingTop: geometry ? `${geometry.topMargin}px` : "var(--cs-hero-top-margin, 112px)",
        }
      : {
          height: geometry
            ? `${geometry.fullH + geometry.shrinkScroll}px`
            : "var(--cs-hero-initial-h, 92dvh)",
          minHeight: "440px",
        };

  return (
    <>
      {hasBackground ? (
        <header
          ref={runwayRef}
          id={id}
          data-project-hero="true"
          className="relative w-full"
          style={runwayStyle}
        >
          {reduceMotion ? (
            <div
              className="mx-auto relative overflow-hidden bg-[#eef3f8]"
              style={{
                width: geometry ? `${geometry.targetW}px` : "var(--cs-content-w)",
                height: geometry ? `${geometry.scaledH}px` : "480px",
                borderRadius: `${rules.heroShrunkRadiusPx}px`,
                boxShadow: rules.heroShowBorder
                  ? "inset 0 0 0 1px rgba(15, 23, 42, 0.1)"
                  : undefined,
              }}
            >
              <HeroRippleContext.Provider value={false}>
                {background ||
                  (mediaSrc &&
                    (isAnimated ? (
                      <Image
                        src={mediaSrc}
                        alt={title}
                        fill
                        unoptimized
                        priority
                        sizes="100vw"
                        className="pointer-events-none select-none object-cover object-center"
                      />
                    ) : (
                      <ProjectMockupBackground
                        src={mediaSrc}
                        alt={title}
                        rippleActive={false}
                      />
                    )))}
              </HeroRippleContext.Provider>
            </div>
          ) : (
            <div
              className="sticky top-0 flex w-full items-start justify-center overflow-hidden"
              style={{
                height: geometry
                  ? `${geometry.fullH}px`
                  : "var(--cs-hero-initial-h, 92dvh)",
              }}
            >
              <HeroRippleOpacityContext.Provider value={rippleOpacity}>
                <motion.div
                  style={
                    geometry
                      ? {
                          width: "100%",
                          height: `${geometry.fullH}px`,
                          scale,
                          y,
                          borderRadius,
                          transformOrigin: "center top",
                        }
                      : {
                          width: "100%",
                          height: "100%",
                          borderRadius: `${rules.heroInitialRadiusPx}px`,
                        }
                  }
                  className="relative overflow-hidden bg-[#eef3f8] will-change-transform"
                >
                  {background ||
                    (mediaSrc &&
                      (isAnimated ? (
                        <Image
                          src={mediaSrc}
                          alt={title}
                          fill
                          unoptimized
                          priority
                          sizes="100vw"
                          className="pointer-events-none select-none object-cover object-center"
                        />
                      ) : (
                        <ProjectMockupBackground src={mediaSrc} alt={title} />
                      )))}
                  {rules.heroShowBorder && (
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{
                        opacity: borderOpacity,
                        boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.12)",
                      }}
                    />
                  )}
                </motion.div>
              </HeroRippleOpacityContext.Provider>
            </div>
          )}
        </header>
      ) : (
        <div
          id={id}
          data-project-hero="true"
          style={{ height: "var(--cs-hero-top-margin, 112px)" }}
        />
      )}

      <motion.div
        ref={measureRef}
        data-project-metadata="true"
        className="cs-measure relative z-10 text-[#08090a]"
        style={{
          marginTop:
            hasBackground && !reduceMotion && geometry
              ? `-${geometry.deadSpace}px`
              : "0px",
          paddingTop: hasBackground
            ? "var(--cs-hero-title-gap, 44px)"
            : "24px",
          paddingBottom: "var(--cs-meta-body-gap, 72px)",
          ...(hasBackground && !reduceMotion && geometry
            ? { opacity: titleOpacity, y: titleY }
            : {}),
        }}
      >
        {previousPart && (
          <Link
            href={previousPart.href}
            rel="prev"
            className="mb-4 inline-flex items-center gap-1.5 text-sm text-[#626773] underline underline-offset-4 transition-colors hover:text-[#08090a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3BA0FF]"
          >
            ← {previousPart.label}
          </Link>
        )}

        <h1 className="cs-h1 text-[#08090a]">{title}</h1>

        {(summary || summaryLines) && (
          <p
            className="cs-subtitle max-w-[60ch] text-[#525b63]"
            style={{ marginTop: "var(--cs-title-subtitle-gap, 18px)" }}
          >
            {summary ?? summaryLines?.join(" ")}
          </p>
        )}

        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2.5">
            {links.map((link) => {
              const isInternal =
                link.href.startsWith("/") || link.href.startsWith("#");
              return (
                <a
                  aria-label={
                    isInternal
                      ? `Go to ${link.label}`
                      : `Open ${link.label} in a new tab`
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 py-2 text-sm font-medium text-[#08090a] transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3BA0FF]"
                  href={link.href}
                  key={`${link.label}-${link.href}`}
                  rel={isInternal ? undefined : "noreferrer"}
                  target={isInternal ? undefined : "_blank"}
                >
                  {link.emoji === "🇨🇳" || link.emoji === "🇯🇵" ? (
                    <Image
                      src={`/assets/flags/${link.emoji === "🇨🇳" ? "china" : "japan"}.svg`}
                      alt=""
                      width={24}
                      height={16}
                      unoptimized
                      className="h-4 w-6 shrink-0"
                    />
                  ) : link.emoji ? (
                    <span aria-hidden="true" className="shrink-0 text-base leading-none">
                      {link.emoji}
                    </span>
                  ) : (
                    <LinkIcon icon={link.icon} />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>
        )}

        {hasMetadata && (
          <dl
            className="grid grid-cols-1 gap-x-6 gap-y-5 border-t border-black/10 pt-6 sm:grid-cols-3"
            style={{ marginTop: "var(--cs-subtitle-meta-gap, 32px)" }}
          >
            {metaItems.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="cs-meta-label">{label}</dt>
                <dd className="cs-meta-value mt-1 text-[#08090a]">
                  {label === "Status" && value === "Live" ? (
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full bg-[#16a34a]"
                      />
                      {value}
                    </span>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
            {outcome && (
              <div className="min-w-0 sm:col-span-3">
                <dt className="cs-meta-label">Outcome</dt>
                <dd className="cs-meta-value mt-1 text-[#08090a]">{outcome}</dd>
              </div>
            )}
          </dl>
        )}
      </motion.div>
    </>
  );
}
