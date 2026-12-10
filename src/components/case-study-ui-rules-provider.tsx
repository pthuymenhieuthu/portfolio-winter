"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CASE_STUDY_UI_RULES_EVENT,
  CASE_STUDY_UI_RULES_STORAGE_KEY,
  DEFAULT_CASE_STUDY_UI_RULES,
  sanitizeCaseStudyUiRules,
  uiRulesToCssVars,
  type CaseStudyUiRules,
} from "@/lib/case-study-ui-rules";

const DevCaseStudyTuner =
  process.env.NODE_ENV === "development"
    ? dynamic(
        () =>
          import("@/components/dev-case-study-tuner").then(
            (mod) => mod.DevCaseStudyTuner
          ),
        { ssr: false }
      )
    : null;

type SaveStatus = "idle" | "saving" | "saved" | "error";

type CaseStudyUiRulesContextValue = {
  rules: CaseStudyUiRules;
  updateRules: (patch: Partial<CaseStudyUiRules>) => void;
  resetRules: () => void;
  saveToRepo: () => Promise<void>;
  saveStatus: SaveStatus;
  isDev: boolean;
};

const CaseStudyUiRulesContext = createContext<CaseStudyUiRulesContextValue>({
  rules: DEFAULT_CASE_STUDY_UI_RULES,
  updateRules: () => {},
  resetRules: () => {},
  saveToRepo: async () => {},
  saveStatus: "idle",
  isDev: false,
});

export function useCaseStudyUiRules() {
  return useContext(CaseStudyUiRulesContext);
}

const isDevelopment = process.env.NODE_ENV === "development";

function GridOverlay({ columns }: { columns: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45]"
    >
      <div
        className="cs-grid-overlay-cols mx-auto grid h-full w-full"
        style={{
          maxWidth: "var(--cs-grid-max-w)",
          paddingInline: "var(--cs-grid-margin)",
          gap: "var(--cs-grid-gutter)",
        }}
      >
        {Array.from({ length: columns }, (_, index) => (
          <div
            key={index}
            className="cs-grid-overlay-item h-full border-x border-[#3BA0FF]/20 bg-[#3BA0FF]/[0.04]"
          />
        ))}
      </div>
    </div>
  );
}

export function CaseStudyUiRulesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [rules, setRules] = useState<CaseStudyUiRules>(
    DEFAULT_CASE_STUDY_UI_RULES
  );
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    if (!isDevelopment) return;
    try {
      const saved = window.localStorage.getItem(
        CASE_STUDY_UI_RULES_STORAGE_KEY
      );
      if (saved) {
        setRules(sanitizeCaseStudyUiRules(JSON.parse(saved)));
      }
    } catch {
      // Ignore invalid localStorage payloads.
    }

    const handleExternalSync = (event: Event) => {
      const custom = event as CustomEvent<CaseStudyUiRules>;
      if (custom.detail) {
        setRules(sanitizeCaseStudyUiRules(custom.detail));
      }
    };
    window.addEventListener(CASE_STUDY_UI_RULES_EVENT, handleExternalSync);
    return () =>
      window.removeEventListener(CASE_STUDY_UI_RULES_EVENT, handleExternalSync);
  }, []);

  const updateRules = useCallback((patch: Partial<CaseStudyUiRules>) => {
    setRules((previous) => {
      const next = sanitizeCaseStudyUiRules({ ...previous, ...patch });
      if (isDevelopment) {
        try {
          window.localStorage.setItem(
            CASE_STUDY_UI_RULES_STORAGE_KEY,
            JSON.stringify(next)
          );
        } catch {
          // Ignore quota errors.
        }
      }
      return next;
    });
    setSaveStatus("idle");
  }, []);

  const resetRules = useCallback(() => {
    setRules(DEFAULT_CASE_STUDY_UI_RULES);
    if (isDevelopment) {
      try {
        window.localStorage.removeItem(CASE_STUDY_UI_RULES_STORAGE_KEY);
      } catch {
        // Ignore storage errors.
      }
    }
    setSaveStatus("idle");
  }, []);

  const saveToRepo = useCallback(async () => {
    if (!isDevelopment) return;
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/dev-ui-rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rules }),
      });
      if (!response.ok) throw new Error("Save failed");
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  }, [rules]);

  const value = useMemo<CaseStudyUiRulesContextValue>(
    () => ({
      rules,
      updateRules,
      resetRules,
      saveToRepo,
      saveStatus,
      isDev: isDevelopment,
    }),
    [rules, updateRules, resetRules, saveToRepo, saveStatus]
  );

  const cssVars = useMemo(() => uiRulesToCssVars(rules), [rules]);

  return (
    <CaseStudyUiRulesContext.Provider value={value}>
      <div
        data-cs-page="true"
        style={cssVars}
        className="cs-root relative w-full"
      >
        <div aria-hidden="true" className="cs-top-blur" />
        {isDevelopment && rules.showGridOverlay && (
          <GridOverlay columns={rules.gridColumns} />
        )}
        {children}
        {DevCaseStudyTuner && <DevCaseStudyTuner />}
      </div>
    </CaseStudyUiRulesContext.Provider>
  );
}
