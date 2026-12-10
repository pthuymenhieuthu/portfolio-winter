import type { CSSProperties } from "react";
import defaultRulesJson from "@/data/case-study-ui-rules.json";

export type CaseStudyFontKey = "heading" | "sans" | "krub";

export type CaseStudyUiRules = {
  // Grid & layout
  gridColumns: number;
  gridMaxWidth: number;
  gridGutter: number;
  gridMarginDesktop: number;
  gridMarginMobile: number;
  contentSpan: number;
  tabletContentSpan: number;
  mediaSpan: number;
  showGridOverlay: boolean;

  // Hero & scroll shrink
  heroInitialHeightVh: number;
  heroTopMarginPx: number;
  heroShrinkScrollPx: number;
  heroInitialRadiusPx: number;
  heroShrunkRadiusPx: number;
  mediaRadiusPx: number;
  cardRadiusPx: number;
  deviceRadiusPx: number;
  heroShowBorder: boolean;
  heroDisableRippleThreshold: number;

  // Typefaces
  headingFont: CaseStudyFontKey;
  bodyFont: CaseStudyFontKey;
  secondaryFont: CaseStudyFontKey;

  // Typography scale
  h1SizeDesktop: number;
  h1SizeMobile: number;
  h1Weight: number;
  h1LineHeight: number;
  h1Tracking: number;
  subtitleSize: number;
  subtitleLineHeight: number;
  metaLabelSize: number;
  metaValueSize: number;
  eyebrowSize: number;
  h2SizeDesktop: number;
  h2SizeMobile: number;
  h2Weight: number;
  h2LineHeight: number;
  h2Tracking: number;
  h3Size: number;
  h3Weight: number;
  subheadWeight: number;
  bodySize: number;
  bodyWeight: number;
  bodyLineHeight: number;
  captionSize: number;

  // Spacing
  heroToTitleGap: number;
  titleToSubtitleGap: number;
  subtitleToMetaGap: number;
  metaToBodyGap: number;
  sectionGap: number;
  eyebrowToHeadingGap: number;
  headingToSubtitleGap: number;
  headingToMediaGap: number;
  paragraphGap: number;
};

export const DEFAULT_CASE_STUDY_UI_RULES: CaseStudyUiRules =
  defaultRulesJson as CaseStudyUiRules;

export const CASE_STUDY_UI_RULES_STORAGE_KEY = "portfolio_cs_ui_rules_v1";
export const CASE_STUDY_UI_RULES_EVENT = "cs-ui-rules-change";

export const CASE_STUDY_FONT_OPTIONS: ReadonlyArray<{
  value: CaseStudyFontKey;
  label: string;
  stack: string;
}> = [
  {
    value: "heading",
    label: "Alte Haas Grotesk (Heading)",
    stack: "var(--font-heading), sans-serif",
  },
  {
    value: "sans",
    label: "Momo Trust Sans (Primary Body)",
    stack: "var(--font-sans), sans-serif",
  },
  {
    value: "krub",
    label: "Krub (Secondary)",
    stack: "var(--font-krub), sans-serif",
  },
];

export function resolveFontStack(key: CaseStudyFontKey): string {
  return (
    CASE_STUDY_FONT_OPTIONS.find((item) => item.value === key)?.stack ??
    "var(--font-sans), sans-serif"
  );
}

const FONT_KEYS = new Set<CaseStudyFontKey>(["heading", "sans", "krub"]);

export function sanitizeCaseStudyUiRules(
  raw: unknown,
  fallback: CaseStudyUiRules = DEFAULT_CASE_STUDY_UI_RULES
): CaseStudyUiRules {
  if (!raw || typeof raw !== "object") return { ...fallback };
  const input = raw as Record<string, unknown>;
  const num = (key: keyof CaseStudyUiRules, min: number, max: number) => {
    const val = input[key];
    if (typeof val !== "number" || !Number.isFinite(val)) {
      return fallback[key] as number;
    }
    return Math.min(max, Math.max(min, val));
  };
  const font = (key: "headingFont" | "bodyFont" | "secondaryFont") => {
    const val = input[key];
    return typeof val === "string" && FONT_KEYS.has(val as CaseStudyFontKey)
      ? (val as CaseStudyFontKey)
      : fallback[key];
  };

  return {
    gridColumns: Math.round(num("gridColumns", 8, 16)),
    gridMaxWidth: Math.round(num("gridMaxWidth", 1040, 1920)),
    gridGutter: Math.round(num("gridGutter", 8, 40)),
    gridMarginDesktop: Math.round(num("gridMarginDesktop", 16, 96)),
    gridMarginMobile: Math.round(num("gridMarginMobile", 12, 40)),
    contentSpan: Math.round(num("contentSpan", 4, 12)),
    tabletContentSpan: Math.round(num("tabletContentSpan", 4, 12)),
    mediaSpan: Math.round(num("mediaSpan", 4, 12)),
    showGridOverlay:
      typeof input.showGridOverlay === "boolean"
        ? input.showGridOverlay
        : fallback.showGridOverlay,

    heroInitialHeightVh: Math.round(num("heroInitialHeightVh", 55, 100)),
    heroTopMarginPx: Math.round(num("heroTopMarginPx", 48, 280)),
    heroShrinkScrollPx: Math.round(num("heroShrinkScrollPx", 160, 720)),
    heroInitialRadiusPx: Math.round(num("heroInitialRadiusPx", 0, 32)),
    heroShrunkRadiusPx: Math.round(num("heroShrunkRadiusPx", 0, 32)),
    mediaRadiusPx: Math.round(num("mediaRadiusPx", 0, 36)),
    cardRadiusPx: Math.round(num("cardRadiusPx", 0, 36)),
    deviceRadiusPx: Math.round(num("deviceRadiusPx", 0, 36)),
    heroShowBorder:
      typeof input.heroShowBorder === "boolean"
        ? input.heroShowBorder
        : fallback.heroShowBorder,
    heroDisableRippleThreshold: Number(
      num("heroDisableRippleThreshold", 0.02, 0.9).toFixed(2)
    ),

    headingFont: font("headingFont"),
    bodyFont: font("bodyFont"),
    secondaryFont: font("secondaryFont"),

    h1SizeDesktop: Math.round(num("h1SizeDesktop", 28, 72)),
    h1SizeMobile: Math.round(num("h1SizeMobile", 22, 48)),
    h1Weight: Math.round(num("h1Weight", 300, 700) / 100) * 100,
    h1LineHeight: Number(num("h1LineHeight", 1.0, 1.5).toFixed(2)),
    h1Tracking: Number(num("h1Tracking", -0.06, 0.04).toFixed(3)),
    subtitleSize: Math.round(num("subtitleSize", 13, 24)),
    subtitleLineHeight: Number(num("subtitleLineHeight", 1.2, 2.0).toFixed(2)),
    metaLabelSize: Math.round(num("metaLabelSize", 11, 18)),
    metaValueSize: Math.round(num("metaValueSize", 12, 22)),
    eyebrowSize: Math.round(num("eyebrowSize", 11, 28)),
    h2SizeDesktop: Math.round(num("h2SizeDesktop", 20, 48)),
    h2SizeMobile: Math.round(num("h2SizeMobile", 18, 36)),
    h2Weight: Math.round(num("h2Weight", 300, 700) / 100) * 100,
    h2LineHeight: Number(num("h2LineHeight", 1.05, 1.6).toFixed(2)),
    h2Tracking: Number(num("h2Tracking", -0.05, 0.04).toFixed(3)),
    h3Size: Math.round(num("h3Size", 16, 34)),
    h3Weight: Math.round(num("h3Weight", 300, 700) / 100) * 100,
    subheadWeight: Math.round(num("subheadWeight", 300, 700) / 100) * 100,
    bodySize: Math.round(num("bodySize", 13, 22)),
    bodyWeight: Math.round(num("bodyWeight", 300, 600) / 100) * 100,
    bodyLineHeight: Number(num("bodyLineHeight", 1.35, 2.1).toFixed(2)),
    captionSize: Math.round(num("captionSize", 11, 16)),

    heroToTitleGap: Math.round(num("heroToTitleGap", 16, 120)),
    titleToSubtitleGap: Math.round(num("titleToSubtitleGap", 6, 48)),
    subtitleToMetaGap: Math.round(num("subtitleToMetaGap", 12, 72)),
    metaToBodyGap: Math.round(num("metaToBodyGap", 24, 160)),
    sectionGap: Math.round(num("sectionGap", 32, 200)),
    eyebrowToHeadingGap: Math.round(num("eyebrowToHeadingGap", 4, 36)),
    headingToSubtitleGap: Math.round(num("headingToSubtitleGap", 6, 48)),
    headingToMediaGap: Math.round(num("headingToMediaGap", 12, 72)),
    paragraphGap: Math.round(num("paragraphGap", 8, 36)),
  };
}

export function uiRulesToCssVars(rules: CaseStudyUiRules): CSSProperties {
  const safeContentSpan = Math.min(rules.contentSpan, rules.gridColumns);
  const safeTabletSpan = Math.min(rules.tabletContentSpan, rules.gridColumns);
  const safeMediaSpan = Math.min(rules.mediaSpan, rules.gridColumns);

  return {
    "--cs-grid-cols": String(rules.gridColumns),
    "--cs-grid-max-w": `${rules.gridMaxWidth}px`,
    "--cs-grid-gutter": `${rules.gridGutter}px`,
    "--cs-grid-margin-desktop": `${rules.gridMarginDesktop}px`,
    "--cs-grid-margin-mobile": `${rules.gridMarginMobile}px`,
    "--cs-content-span": String(safeContentSpan),
    "--cs-tablet-content-span": String(safeTabletSpan),
    "--cs-media-span": String(safeMediaSpan),

    "--cs-hero-initial-h": `${rules.heroInitialHeightVh}dvh`,
    "--cs-hero-top-margin": `${rules.heroTopMarginPx}px`,
    "--cs-hero-shrink-scroll": `${rules.heroShrinkScrollPx}px`,
    "--cs-hero-initial-radius": `${rules.heroInitialRadiusPx}px`,
    "--cs-hero-shrunk-radius": `${rules.heroShrunkRadiusPx}px`,
    "--cs-media-radius": `${rules.mediaRadiusPx}px`,
    "--cs-card-radius": `${rules.cardRadiusPx}px`,
    "--cs-device-radius": `${rules.deviceRadiusPx}px`,

    "--cs-font-heading": resolveFontStack(rules.headingFont),
    "--cs-font-body": resolveFontStack(rules.bodyFont),
    "--cs-font-secondary": resolveFontStack(rules.secondaryFont),

    "--cs-h1-desktop": `${rules.h1SizeDesktop}px`,
    "--cs-h1-mobile": `${rules.h1SizeMobile}px`,
    "--cs-h1-weight": String(rules.h1Weight),
    "--cs-h1-lh": String(rules.h1LineHeight),
    "--cs-h1-tracking": `${rules.h1Tracking}em`,
    "--cs-subtitle-size": `${rules.subtitleSize}px`,
    "--cs-subtitle-lh": String(rules.subtitleLineHeight),
    "--cs-meta-label-size": `${rules.metaLabelSize}px`,
    "--cs-meta-value-size": `${rules.metaValueSize}px`,
    "--cs-eyebrow-size": `${rules.eyebrowSize}px`,
    "--cs-h2-desktop": `${rules.h2SizeDesktop}px`,
    "--cs-h2-mobile": `${rules.h2SizeMobile}px`,
    "--cs-h2-weight": String(rules.h2Weight),
    "--cs-h2-lh": String(rules.h2LineHeight),
    "--cs-h2-tracking": `${rules.h2Tracking}em`,
    "--cs-h3-size": `${rules.h3Size}px`,
    "--cs-h3-weight": String(rules.h3Weight),
    "--cs-subhead-weight": String(rules.subheadWeight),
    "--cs-body-size": `${rules.bodySize}px`,
    "--cs-body-weight": String(rules.bodyWeight),
    "--cs-body-lh": String(rules.bodyLineHeight),
    "--cs-caption-size": `${rules.captionSize}px`,

    "--cs-hero-title-gap": `${rules.heroToTitleGap}px`,
    "--cs-title-subtitle-gap": `${rules.titleToSubtitleGap}px`,
    "--cs-subtitle-meta-gap": `${rules.subtitleToMetaGap}px`,
    "--cs-meta-body-gap": `${rules.metaToBodyGap}px`,
    "--cs-section-gap": `${rules.sectionGap}px`,
    "--cs-eyebrow-heading-gap": `${rules.eyebrowToHeadingGap}px`,
    "--cs-heading-subtitle-gap": `${rules.headingToSubtitleGap}px`,
    "--cs-heading-media-gap": `${rules.headingToMediaGap}px`,
    "--cs-paragraph-gap": `${rules.paragraphGap}px`,
  } as CSSProperties;
}
