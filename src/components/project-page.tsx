import type { ReactNode } from "react";
import { PortfolioContactFooter } from "@/components/portfolio-contact-footer";
import { CaseStudyUiRulesProvider } from "@/components/case-study-ui-rules-provider";

export function ProjectPage({ children }: { children: ReactNode }) {
  return (
    <CaseStudyUiRulesProvider>
      {children}
      <PortfolioContactFooter variant="project" />
    </CaseStudyUiRulesProvider>
  );
}
