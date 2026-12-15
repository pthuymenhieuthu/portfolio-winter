import type { ReactNode } from "react";

// Text enters independently as it reaches the viewport, even in long sections.
type SectionProps = { children: ReactNode; className?: string };

export function CaseStudyScrollReveal({ children, className }: SectionProps) {
  return <div className={className}>{children}</div>;
}

export function CaseStudyRevealSection({ children, className, id }: SectionProps & { id?: string }) {
  return <section className={className} id={id}>{children}</section>;
}
