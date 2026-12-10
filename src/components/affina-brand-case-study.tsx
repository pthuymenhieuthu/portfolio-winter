"use client";

import { ProjectCaseStudyHero } from "@/components/project-case-study-hero";
import { CaseStudySectionNavigation } from "@/components/case-study-section-navigation";
import { AffinaMockupHero } from "@/components/affina-mockup-hero";
import { projectMeshPalettes } from "@/components/project-mesh-gradient";
import { CaseStudyNextProjects } from "@/components/case-study-next-projects";
import { LeadScene, SystemUpdateScene } from "./affina-showcase-scenes";
import styles from "./affina-showcase.module.css";
import { AffinaTokenComparison } from "./affina-token-comparison";
import { AffinaBrandApplication } from "./affina-brand-application";
import Link from "next/link";
import Image from "next/image";
import { BeforeAfterSlider } from "@/components/motion/before-after-slider";
import { AffinaTargetAudience } from "./affina-target-audience";

const brandSections = [
  { id: "affina-lead-title", label: "Founder" },
  { id: "affina-brand-audience", label: "User persona" },
  { id: "affina-identity-title", label: "Identity" },
  { id: "affina-design-system", label: "Design system" },
  { id: "affina-mascot-title", label: "Mascot" },
  { id: "affina-application-title", label: "Application" },
  { id: "affina-brand-next", label: "Next projects" },
] as const;

export function AffinaBrandCaseStudy() {
  return <main className={styles.page}>
    <CaseStudySectionNavigation heroId="affina-brand-overview" sections={brandSections} />
    <ProjectCaseStudyHero metadataWidth="wide" id="affina-brand-overview" title="Affina — Brand Rebuild [P1]" titleLines={["Affina —", "Brand Rebuild [P1]"]} role="Brand & Product Designer" scope="Logo, brand guidelines, design system" status="Design exploration" outcome="Identity across app and website" colors={projectMeshPalettes.affina} background={<AffinaMockupHero/>} appearance="light" summary="I rebuilt Affina’s visual identity and design system as the company brought insurance, healthcare, and finance together under one brand. I designed the new logo, developed the brand guidelines, and worked with developers to carry the new identity into the product."/>
    <div className={styles.body}>
      <div className={styles.stack}>
        <section className={styles.row} aria-labelledby="affina-lead-title">
          <div className={styles.copy}><span className="project-section-marker">01 · Founder</span><h2 id="affina-lead-title">Working directly with the founder</h2><blockquote>“I worked directly with the founder from the start to agree on who we were designing for, how Affina should feel, and how that direction would carry through to the app and website.”</blockquote></div><LeadScene/>
        </section>
        <AffinaTargetAudience part="brand" />
        <section aria-labelledby="affina-identity-title">
          <div className={styles.row}><div className={styles.copy}><span className="project-section-marker">02 · Identity</span><h2 id="affina-identity-title">Rebuilding the Affina identity</h2></div><div className={styles.copy}><p>Protection was already part of Affina’s identity. I carried that idea into the redesign through three leaf-like shapes that form an ‘A’ and suggest a shield. The three shapes represent insurance, healthcare, and finance.</p></div></div>
          <BeforeAfterSlider className={styles.logoComparison}
            labels={{label:"Compare Affina previous and new identities",before:"Previous identity",after:"New identity",valueText:"{value}% previous identity"}}
            before={<div className={styles.logoComparisonLayer}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/affina/brand-rebuild/previous-identity-full.svg" alt="Previous Affina logo with its original Vietnamese tagline from the 2024 brand guidelines" draggable={false}/>
            </div>}
            after={<div className={styles.logoComparisonLayer}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/affina/brand-rebuild/affina-horizontal.svg" alt="New Affina horizontal logo" draggable={false}/>
            </div>}
          />
          <figure className={styles.brandOverview}>
            <Image src="/assets/affina/brand-rebuild/brand-overview-v2.png" alt="Affina brand colors, logo keychain, mascot and insurance campaign artwork" width={3753} height={2108} unoptimized />
          </figure>
        </section>
        <section id="affina-design-system" aria-labelledby="affina-design-system-title">
          <div className={styles.sectionIntro}><span className="project-section-marker">03 · Design system</span><h2 className={styles.heading} id="affina-design-system-title">Rebuilding the design system</h2><p>I worked closely with developers to rebuild Affina’s design system. We agreed on a naming convention in Figma and used it in the JSON exports I shared with the team. Whenever I updated the system, I documented what changed and let developers know so they could keep the implementation in sync.</p></div>
          <AffinaTokenComparison/>
          <div className={styles.systemUpdate}><SystemUpdateScene/></div>
        </section>
        <section aria-labelledby="affina-mascot-title">
          <div className={styles.copy}><span className="project-section-marker">04 · Mascot</span><h2 id="affina-mascot-title">Giving Affina a character</h2><p className={styles.intro}>I explored how a mascot could make Affina feel more approachable. Here’s the concept I developed alongside the version the founder selected.</p></div>
          <div className={styles.mascots}>
            <figure className={styles.mascot}><div className={styles.mascotFrame}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/affina/brand-rebuild/mascot-concept.png" alt="My mascot concept: a waving white guardian with wings and a pink shield" width="1280" height="1280" loading="lazy"/>
            </div><figcaption>My mascot concept</figcaption></figure>
            <figure className={styles.mascot}><div className={styles.mascotFrame}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/affina/brand-rebuild/mascot-nova.png" alt="FINA NOVA, the founder-selected mascot, waving with a shield and pink and blue headset" width="1500" height="1800" loading="lazy"/>
            </div><figcaption>Founder-selected mascot · FINA NOVA</figcaption></figure>
          </div>
        </section>
        <section aria-labelledby="affina-application-title">
          <AffinaBrandApplication/>
          <div className={styles.nextPart}><Link className={styles.projectCta} href="/blog/affina-product-design">Next part: Affina — Product Design [P2] →</Link></div>
        </section>
      </div>
      <div className={styles.footer}><CaseStudyNextProjects currentHref="/blog/affina" id="affina-brand-next"/></div>
    </div>
  </main>;
}
