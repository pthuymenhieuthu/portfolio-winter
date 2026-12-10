"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Grid,
  RotateCcw,
  Save,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useCaseStudyUiRules } from "@/components/case-study-ui-rules-provider";
import {
  CASE_STUDY_FONT_OPTIONS,
  type CaseStudyFontKey,
  type CaseStudyUiRules,
} from "@/lib/case-study-ui-rules";
import { cn } from "@/lib/utils";

type TabId = "grid" | "hero" | "radius" | "fonts" | "type" | "space";

const TABS: ReadonlyArray<{ id: TabId; label: string }> = [
  { id: "grid", label: "Grid" },
  { id: "hero", label: "Hero" },
  { id: "radius", label: "Radius" },
  { id: "fonts", label: "Fonts" },
  { id: "type", label: "Type" },
  { id: "space", label: "Space" },
];

function SliderRow({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "px",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (next: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-[11px] leading-none">
        <span className="text-slate-600">{label}</span>
        <span className="font-mono font-medium text-slate-900">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer accent-[#0096F7]"
      />
    </label>
  );
}

function FontSelectRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: CaseStudyFontKey;
  onChange: (next: CaseStudyFontKey) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] font-medium text-slate-600">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as CaseStudyFontKey)}
        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#0096F7] focus:outline-none"
      >
        {CASE_STUDY_FONT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function DevCaseStudyTuner() {
  const { rules, updateRules, resetRules, saveToRepo, saveStatus } =
    useCaseStudyUiRules();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<TabId>("grid");
  const [copied, setCopied] = useState(false);

  const setNum = (key: keyof CaseStudyUiRules) => (val: number) =>
    updateRules({ [key]: val } as Partial<CaseStudyUiRules>);

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(rules, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors.
    }
  };

  if (!open) {
    return (
      <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-2">
        <button
          type="button"
          onClick={() => updateRules({ showGridOverlay: !rules.showGridOverlay })}
          title="Toggle 12-col grid overlay"
          className={cn(
            "flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium shadow-lg backdrop-blur-md transition",
            rules.showGridOverlay
              ? "border-[#0096F7] bg-[#0096F7] text-white"
              : "border-slate-200/90 bg-white/90 text-slate-800 hover:bg-white"
          )}
        >
          <Grid className="size-3.5" />
          <span>Grid</span>
        </button>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-9 items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 text-xs font-medium text-slate-900 shadow-lg backdrop-blur-md transition hover:bg-white"
        >
          <SlidersHorizontal className="size-3.5 text-[#0096F7]" />
          <span>UI Rules</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Local UI Rules Tuner"
      className="fixed bottom-4 right-4 z-[60] flex max-h-[82dvh] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/95 text-slate-900 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-3.5 text-[#0096F7]" />
          <span className="text-xs font-semibold">Case Study UI Rules</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
            LOCAL
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              updateRules({ showGridOverlay: !rules.showGridOverlay })
            }
            title="Toggle 12-column grid overlay"
            className={cn(
              "flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium transition",
              rules.showGridOverlay
                ? "bg-[#0096F7] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            )}
          >
            <Grid className="size-3" />
            <span>Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close UI Rules panel"
            className="flex size-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1 border-b border-slate-200 bg-slate-50/80 p-1.5">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-lg py-1.5 text-[11px] font-medium transition",
              tab === item.id
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-3.5">
        {tab === "grid" && (
          <>
            <SliderRow
              label="Grid Columns (Desktop)"
              value={rules.gridColumns}
              min={8}
              max={16}
              unit=" cols"
              onChange={setNum("gridColumns")}
            />
            <SliderRow
              label="Text Span (Desktop)"
              value={rules.contentSpan}
              min={4}
              max={rules.gridColumns}
              unit={` / ${rules.gridColumns}`}
              onChange={setNum("contentSpan")}
            />
            <SliderRow
              label="Text Span (Tablet)"
              value={rules.tabletContentSpan}
              min={4}
              max={rules.gridColumns}
              unit={` / ${rules.gridColumns}`}
              onChange={setNum("tabletContentSpan")}
            />
            <SliderRow
              label="Media / Prototype Span"
              value={rules.mediaSpan}
              min={4}
              max={rules.gridColumns}
              unit={` / ${rules.gridColumns}`}
              onChange={setNum("mediaSpan")}
            />
            <SliderRow
              label="Grid Max Width"
              value={rules.gridMaxWidth}
              min={1120}
              max={1800}
              step={20}
              onChange={setNum("gridMaxWidth")}
            />
            <SliderRow
              label="Grid Gutter"
              value={rules.gridGutter}
              min={8}
              max={36}
              step={2}
              onChange={setNum("gridGutter")}
            />
            <SliderRow
              label="Side Margin (Desktop / Tablet)"
              value={rules.gridMarginDesktop}
              min={16}
              max={72}
              step={4}
              onChange={setNum("gridMarginDesktop")}
            />
            <SliderRow
              label="Side Margin (Mobile)"
              value={rules.gridMarginMobile}
              min={12}
              max={36}
              step={2}
              onChange={setNum("gridMarginMobile")}
            />
          </>
        )}

        {tab === "hero" && (
          <>
            <SliderRow
              label="Hero Initial Height"
              value={rules.heroInitialHeightVh}
              min={60}
              max={100}
              unit="dvh"
              onChange={setNum("heroInitialHeightVh")}
            />
            <SliderRow
              label="Shrunk Top Margin"
              value={rules.heroTopMarginPx}
              min={56}
              max={240}
              step={4}
              onChange={setNum("heroTopMarginPx")}
            />
            <SliderRow
              label="Scroll Shrink Distance"
              value={rules.heroShrinkScrollPx}
              min={180}
              max={640}
              step={20}
              onChange={setNum("heroShrinkScrollPx")}
            />
            <SliderRow
              label="Hero Initial Radius"
              value={rules.heroInitialRadiusPx}
              min={0}
              max={28}
              step={2}
              onChange={setNum("heroInitialRadiusPx")}
            />
            <SliderRow
              label="Hero Shrunk Radius"
              value={rules.heroShrunkRadiusPx}
              min={0}
              max={28}
              step={2}
              onChange={setNum("heroShrunkRadiusPx")}
            />
            <SliderRow
              label="Disable Ripple At Progress"
              value={rules.heroDisableRippleThreshold}
              min={0.05}
              max={0.8}
              step={0.05}
              unit=""
              onChange={setNum("heroDisableRippleThreshold")}
            />
            <label className="flex items-center justify-between pt-1 text-xs text-slate-700">
              <span>Show 1px Shrunk Frame Border</span>
              <input
                type="checkbox"
                checked={rules.heroShowBorder}
                onChange={(event) =>
                  updateRules({ heroShowBorder: event.target.checked })
                }
                className="size-4 accent-[#0096F7]"
              />
            </label>
          </>
        )}

        {tab === "radius" && (
          <>
            <SliderRow
              label="Hero Initial Radius"
              value={rules.heroInitialRadiusPx}
              min={0}
              max={32}
              step={2}
              onChange={setNum("heroInitialRadiusPx")}
            />
            <SliderRow
              label="Hero Shrunk Radius"
              value={rules.heroShrunkRadiusPx}
              min={0}
              max={32}
              step={2}
              onChange={setNum("heroShrunkRadiusPx")}
            />
            <SliderRow
              label="Images & Media Frames"
              value={rules.mediaRadiusPx}
              min={0}
              max={36}
              step={2}
              onChange={setNum("mediaRadiusPx")}
            />
            <SliderRow
              label="Cards & Stage Boxes"
              value={rules.cardRadiusPx}
              min={0}
              max={36}
              step={2}
              onChange={setNum("cardRadiusPx")}
            />
            <SliderRow
              label="Mockups & Screens"
              value={rules.deviceRadiusPx}
              min={0}
              max={36}
              step={2}
              onChange={setNum("deviceRadiusPx")}
            />
          </>
        )}

        {tab === "fonts" && (
          <>
            <FontSelectRow
              label="Heading Font (H1, H2, H3)"
              value={rules.headingFont}
              onChange={(val) => updateRules({ headingFont: val })}
            />
            <FontSelectRow
              label="Primary Body Font (p, li, UI)"
              value={rules.bodyFont}
              onChange={(val) => updateRules({ bodyFont: val })}
            />
            <FontSelectRow
              label="Secondary Font (Meta, Marker, Quote)"
              value={rules.secondaryFont}
              onChange={(val) => updateRules({ secondaryFont: val })}
            />
            <p className="rounded-lg bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-600">
              3 font gốc của portfolio: <strong>Alte Haas Grotesk</strong>{" "}
              (Heading), <strong>Momo Trust Sans</strong> (Body),{" "}
              <strong>Krub</strong> (Phụ).
            </p>
          </>
        )}

        {tab === "type" && (
          <>
            <SliderRow
              label="H1 Size (Desktop)"
              value={rules.h1SizeDesktop}
              min={28}
              max={64}
              onChange={setNum("h1SizeDesktop")}
            />
            <SliderRow
              label="H1 Size (Mobile)"
              value={rules.h1SizeMobile}
              min={22}
              max={42}
              onChange={setNum("h1SizeMobile")}
            />
            <SliderRow
              label="H1 Weight"
              value={rules.h1Weight}
              min={300}
              max={700}
              step={100}
              unit=""
              onChange={setNum("h1Weight")}
            />
            <SliderRow
              label="H1 Line Height"
              value={rules.h1LineHeight}
              min={1.0}
              max={1.45}
              step={0.02}
              unit=""
              onChange={setNum("h1LineHeight")}
            />
            <SliderRow
              label="H1 Tracking"
              value={rules.h1Tracking}
              min={-0.05}
              max={0.02}
              step={0.005}
              unit="em"
              onChange={setNum("h1Tracking")}
            />
            <SliderRow
              label="Hero Subtitle Size"
              value={rules.subtitleSize}
              min={13}
              max={22}
              onChange={setNum("subtitleSize")}
            />
            <SliderRow
              label="Metadata Label Size"
              value={rules.metaLabelSize}
              min={11}
              max={16}
              onChange={setNum("metaLabelSize")}
            />
            <SliderRow
              label="Metadata Value Size"
              value={rules.metaValueSize}
              min={12}
              max={20}
              onChange={setNum("metaValueSize")}
            />
            <SliderRow
              label="Section Marker / Eyebrow"
              value={rules.eyebrowSize}
              min={11}
              max={26}
              onChange={setNum("eyebrowSize")}
            />
            <SliderRow
              label="H2 Size (Desktop)"
              value={rules.h2SizeDesktop}
              min={20}
              max={42}
              onChange={setNum("h2SizeDesktop")}
            />
            <SliderRow
              label="H2 Weight"
              value={rules.h2Weight}
              min={300}
              max={700}
              step={100}
              unit=""
              onChange={setNum("h2Weight")}
            />
            <SliderRow
              label="H2 Tracking"
              value={rules.h2Tracking}
              min={-0.05}
              max={0.02}
              step={0.005}
              unit="em"
              onChange={setNum("h2Tracking")}
            />
            <SliderRow
              label="H3 Size"
              value={rules.h3Size}
              min={16}
              max={30}
              onChange={setNum("h3Size")}
            />
            <SliderRow
              label="H3 Weight"
              value={rules.h3Weight}
              min={300}
              max={700}
              step={100}
              unit=""
              onChange={setNum("h3Weight")}
            />
            <SliderRow
              label="Step / Subhead Weight"
              value={rules.subheadWeight}
              min={300}
              max={700}
              step={100}
              unit=""
              onChange={setNum("subheadWeight")}
            />
            <SliderRow
              label="Body Size"
              value={rules.bodySize}
              min={14}
              max={20}
              onChange={setNum("bodySize")}
            />
            <SliderRow
              label="Body Weight"
              value={rules.bodyWeight}
              min={300}
              max={600}
              step={100}
              unit=""
              onChange={setNum("bodyWeight")}
            />
            <SliderRow
              label="Body Line Height"
              value={rules.bodyLineHeight}
              min={1.4}
              max={1.95}
              step={0.02}
              unit=""
              onChange={setNum("bodyLineHeight")}
            />
            <SliderRow
              label="Caption Size"
              value={rules.captionSize}
              min={11}
              max={15}
              onChange={setNum("captionSize")}
            />
          </>
        )}

        {tab === "space" && (
          <>
            <SliderRow
              label="Hero → H1 Gap"
              value={rules.heroToTitleGap}
              min={16}
              max={96}
              step={4}
              onChange={setNum("heroToTitleGap")}
            />
            <SliderRow
              label="H1 → Subtitle Gap"
              value={rules.titleToSubtitleGap}
              min={8}
              max={40}
              step={2}
              onChange={setNum("titleToSubtitleGap")}
            />
            <SliderRow
              label="Subtitle → Metadata Gap"
              value={rules.subtitleToMetaGap}
              min={16}
              max={64}
              step={4}
              onChange={setNum("subtitleToMetaGap")}
            />
            <SliderRow
              label="Metadata → Section 1 Gap"
              value={rules.metaToBodyGap}
              min={32}
              max={144}
              step={4}
              onChange={setNum("metaToBodyGap")}
            />
            <SliderRow
              label="Section ↔ Section Gap"
              value={rules.sectionGap}
              min={40}
              max={180}
              step={4}
              onChange={setNum("sectionGap")}
            />
            <SliderRow
              label="Marker → H2 Gap"
              value={rules.eyebrowToHeadingGap}
              min={4}
              max={32}
              step={2}
              onChange={setNum("eyebrowToHeadingGap")}
            />
            <SliderRow
              label="H2 → Subtitle/Body Gap"
              value={rules.headingToSubtitleGap}
              min={8}
              max={40}
              step={2}
              onChange={setNum("headingToSubtitleGap")}
            />
            <SliderRow
              label="Heading Block → Media Gap"
              value={rules.headingToMediaGap}
              min={12}
              max={64}
              step={4}
              onChange={setNum("headingToMediaGap")}
            />
            <SliderRow
              label="Paragraph ↔ Paragraph"
              value={rules.paragraphGap}
              min={8}
              max={32}
              step={2}
              onChange={setNum("paragraphGap")}
            />
          </>
        )}
      </div>

      <div className="flex items-center gap-1.5 border-t border-slate-200 bg-slate-50 px-3 py-2.5">
        <button
          type="button"
          onClick={saveToRepo}
          disabled={saveStatus === "saving"}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#08090a] px-2.5 py-2 text-[11px] font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
        >
          {saveStatus === "saved" ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span>Saved to repo</span>
            </>
          ) : (
            <>
              <Save className="size-3.5" />
              <span>
                {saveStatus === "saving"
                  ? "Saving..."
                  : saveStatus === "error"
                    ? "Retry Save"
                    : "Save to repo"}
              </span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={copyJson}
          title="Copy JSON"
          className="flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
        >
          {copied ? (
            <Check className="size-3.5 text-emerald-600" />
          ) : (
            <Copy className="size-3.5" />
          )}
          <span>{copied ? "Copied" : "JSON"}</span>
        </button>
        <button
          type="button"
          onClick={resetRules}
          title="Reset to repo defaults"
          className="flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        >
          <RotateCcw className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}
