import type { ReactNode } from "react";
import { PortfolioContactFooter } from "@/components/portfolio-contact-footer";

export function ProjectPage({ children }: { children: ReactNode }) {
  return <>{children}<PortfolioContactFooter variant="project" /></>;
}
