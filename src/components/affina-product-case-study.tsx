"use client";

import { ChevronLeft, ChevronRight, CornerDownRight, Eye, MousePointerClick, Pause, Play, Star, Target, UserPlus, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CaseStudyBubbleIconButton } from "./case-study-bubble-icon-button";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ProjectCaseStudyHero } from "@/components/project-case-study-hero";
import { CaseStudySectionNavigation } from "@/components/case-study-section-navigation";
import { projectMeshPalettes } from "@/components/project-mesh-gradient";
import { CaseStudyNextProjects } from "@/components/case-study-next-projects";
import { AffinaPrototypeModal } from "./affina-prototype-modal";
import { AffinaWebSurvey } from "./affina-web-survey";
import { SilverDesktop, SilverPhone } from "./affina-brand-application";
import { GuidedFlow, ScreenArtwork } from "./affina-guided-flow";
import { salesAssistedFlow, selfServiceFlow } from "./affina-partner-flow-case-study";
import styles from "./affina-showcase.module.css";
import { affinaCaseContext } from "@/data/affina-case-context";
import { affinaCxEvidence } from "@/data/affina-cx-evidence";
import { AffinaTargetAudience } from "./affina-target-audience";
import story from "./affina-product-story.module.css";

const consultationScreens = [
  ["00-intro", "Start"],
  ["01-insurance-type", "Insurance type"],
  ["02-insured-person", "Insured person"],
  ["03-monthly-budget", "Monthly budget"],
  ["04-preferred-insurer", "Preferred insurers"],
  ["05-matching", "Matching"],
  ["06-recommendations", "Recommendations"],
  ["07-comparison", "Compare plans"],
].map(([image, title]) => ({src:`/assets/affina/ai-journey/${image}.webp`, title, width:image === "07-comparison" ? 1508 : 1533, height:image === "07-comparison" ? 4096 : 3317}));

const webConsultationScreens = [
  ["01-insurance-type", "Insurance type"],
  ["02-insured-person", "Insured person"],
  ["03-budget-benefits", "Monthly budget"],
  ["04-extra-benefits-insurer", "Preferred insurers"],
  ["05-loading", "Matching"],
  ["06-results", "Recommendations"],
  ["07-compare-top", "Compare products"],
  ["08-compare-details", "Benefit details"],
].map(([image, title], index) => ({
  src: "/assets/affina/survey-flow/" + image + ".png",
  title,
  width: index === 7 ? 1920 : 3840,
  height: index === 7 ? 912 : 1824,
}));

type FlowPhase = {
  label: string;
  startIndex: number;
};

type FlowScreenItem = {
  sampleData?: boolean;
  src: string;
  title: string;
  description?: string;
  width: number;
  height: number;
};

const productSections = [
  { id: "affina-background", label: "Context" },
  { id: "affina-context-title", label: "CS feedback" },
  { id: "affina-design", label: "Design" },
  { id: "affina-impact-title", label: "Live data" },
  { id: "affina-product-next", label: "Next projects" },
] as const;

function FlowScreens({
  screens,
  phases,
  web = false,
}: {
  screens: readonly FlowScreenItem[];
  phases?: readonly FlowPhase[];
  web?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isNarrow, setIsNarrow] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const reduceMotion = useReducedMotion();

  const resolvedSteps = (phases ?? screens.map((screen, index) => ({
    label: screen.title,
    startIndex: index,
  }))).map((phase, index, list) => {
    const nextStart = list[index + 1]?.startIndex ?? screens.length;
    return {
      label: phase.label,
      screens: screens.slice(phase.startIndex, nextStart),
    };
  });

  const safeStepIndex = Math.min(activeStepIndex, Math.max(0, resolvedSteps.length - 1));
  const currentStep = resolvedSteps[safeStepIndex];
  const stepScreens = currentStep?.screens ?? [];

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const visibleCount = web || isNarrow ? 1 : Math.min(3, Math.max(1, stepScreens.length));
  const maxOffset = Math.max(0, stepScreens.length - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);

  const stateRef = useRef({
    safeStepIndex,
    safeOffset,
    maxOffset,
    stepCount: resolvedSteps.length,
    visibleCount,
  });
  stateRef.current = {
    safeStepIndex,
    safeOffset,
    maxOffset,
    stepCount: resolvedSteps.length,
    visibleCount,
  };

  const selectStep = useCallback((stepIdx: number) => {
    setActiveStepIndex(stepIdx);
    setOffset(0);
  }, []);

  const stepNext = useCallback(() => {
    const s = stateRef.current;
    if (s.safeOffset < s.maxOffset) {
      setOffset(s.safeOffset + 1);
      return;
    }
    const nextStep = (s.safeStepIndex + 1) % s.stepCount;
    setActiveStepIndex(nextStep);
    setOffset(0);
  }, []);

  const stepPrev = useCallback(() => {
    const s = stateRef.current;
    if (s.safeOffset > 0) {
      setOffset(s.safeOffset - 1);
      return;
    }
    const prevStep = (s.safeStepIndex - 1 + s.stepCount) % s.stepCount;
    const prevScreens = resolvedSteps[prevStep]?.screens ?? [];
    const prevVisible = web || isNarrow ? 1 : Math.min(3, Math.max(1, prevScreens.length));
    setActiveStepIndex(prevStep);
    setOffset(Math.max(0, prevScreens.length - prevVisible));
  }, [isNarrow, resolvedSteps, web]);

  useEffect(() => {
    const element = root.current;
    if (!element || !playing || interacting) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    let visible = false;

    const update = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
      if (visible && !document.hidden && !reduced.matches) {
        timer = setInterval(() => {
          const s = stateRef.current;
          if (s.maxOffset > 0) {
            setOffset((prev) => (prev < s.maxOffset ? prev + 1 : 0));
          } else if (s.stepCount > 1) {
            setActiveStepIndex((prev) => (prev + 1) % s.stepCount);
            setOffset(0);
          }
        }, 3200);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      if (timer) clearInterval(timer);
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [playing, interacting]);

  const activeWindowScreens = stepScreens.slice(safeOffset, safeOffset + visibleCount);
  const windowTitles = activeWindowScreens.map((screen) => screen.title).join(" · ");
  const range = visibleCount === 1 ? safeOffset + 1 : `${safeOffset + 1}–${safeOffset + visibleCount}`;
  const hasMultipleSlides = screens.length > 1;

  return (
    <div
      ref={root}
      className={story.flowStage}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
    >
      <div className={story.flowHeader}>
        <div
          className={story.stepProgressBar}
          role="group"
          aria-label="Flow steps"
          style={{ "--flow-steps": resolvedSteps.length } as React.CSSProperties}
        >
          {resolvedSteps.map((step, index) => {
            const isCurrent = index === safeStepIndex;
            const isDone = index < safeStepIndex;
            const totalInStep = Math.max(1, step.screens.length);
            const fillPercent = isDone
              ? 100
              : isCurrent
                ? Math.min(100, Math.round(((safeOffset + visibleCount) / totalInStep) * 100))
                : 0;
            return (
              <button
                key={step.label}
                type="button"
                aria-label={`Step ${index + 1}: ${step.label}`}
                aria-current={isCurrent ? "step" : undefined}
                title={`Step ${index + 1}: ${step.label}`}
                onClick={() => {
                  setPlaying(false);
                  selectStep(index);
                }}
                className={story.stepSegment}
                data-state={isCurrent ? "active" : isDone ? "done" : "upcoming"}
              >
                <span className={story.stepTrack} aria-hidden="true">
                  <span className={story.stepFill} style={{ width: `${fillPercent}%` }} />
                </span>
              </button>
            );
          })}
        </div>
        <div className={story.stepTitleRow}>
          <h4 className={story.screenCaption}>
            Step {safeStepIndex + 1}: {currentStep?.label}
          </h4>
          <p className={story.screenDescription}>
            {stepScreens.length > 1
              ? `${windowTitles} (${range} of ${stepScreens.length} screens)`
              : activeWindowScreens[0]?.description || windowTitles}
          </p>
        </div>
      </div>

      <div className={story.screenViewport}>
        {hasMultipleSlides && (
          <div className={story.navArrowLeft}>
            <CaseStudyBubbleIconButton
              aria-label="Previous screen"
              onClick={() => {
                setPlaying(false);
                stepPrev();
              }}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </CaseStudyBubbleIconButton>
          </div>
        )}

        <div className={story.screenTrack}>
          <motion.div
            className={story.screenTrackInner}
            animate={{ x: `-${(safeOffset * 100) / visibleCount}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 240, damping: 28, mass: 0.75 }
            }
          >
            {stepScreens.map((screen, index) => (
              <figure
                key={screen.src}
                className={story.screenSlide}
                style={{ flex: `0 0 ${100 / visibleCount}%` }}
                aria-label={`${index + 1}. ${screen.title}`}
              >
                {screen.src.includes("/survey-flow/") ? (
                  <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height}
                    unoptimized className={story.deviceArtwork} />
                ) : web ? (
                  <SilverDesktop className={story.flowDesktop} screenLabel={`Scroll ${screen.title}`}>
                    <Image
                      src={screen.src}
                      alt={screen.title}
                      width={screen.width}
                      height={screen.height}
                      unoptimized
                      className={story.deviceArtwork}
                      sizes="(max-width:600px) 80vw, 480px"
                    />
                  </SilverDesktop>
                ) : (
                  <SilverPhone className={story.flowPhone} alt={screen.title}>
                    <ScreenArtwork screen={screen} />
                  </SilverPhone>
                )}
                <figcaption className={story.slideCaption}>
                  {screen.title}{screen.sampleData && <span className={styles.sample}>Sample data</span>}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>

        {hasMultipleSlides && (
          <div className={story.navArrowRight}>
            <CaseStudyBubbleIconButton
              aria-label="Next screen"
              onClick={() => {
                setPlaying(false);
                stepNext();
              }}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </CaseStudyBubbleIconButton>
          </div>
        )}
      </div>

      {hasMultipleSlides && (
        <div className={story.screenControls}>
          <div className={story.pagination}>
            <span>
              {stepScreens.length > 1
                ? `${range} / ${stepScreens.length}`
                : `${safeStepIndex + 1} / ${resolvedSteps.length}`}
            </span>
            {maxOffset > 0 && (
              <div className={story.screenDots} aria-label="Choose slide position">
                {Array.from({ length: maxOffset + 1 }, (_, dotIndex) => (
                  <button
                    type="button"
                    key={dotIndex}
                    aria-label={`Show screens ${dotIndex + 1} to ${dotIndex + visibleCount}`}
                    aria-current={safeOffset === dotIndex ? "true" : undefined}
                    onClick={() => {
                      setPlaying(false);
                      setOffset(dotIndex);
                    }}
                  >
                    <span />
                  </button>
                ))}
              </div>
            )}
          </div>
          {(maxOffset > 0 || resolvedSteps.length > 1) && (
            <CaseStudyBubbleIconButton
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => {
                setPlaying(!playing);
                setInteracting(false);
              }}
            >
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </CaseStudyBubbleIconButton>
          )}
        </div>
      )}
    </div>
  );
}

// Display original review artwork and avoid duplicating image footers in HTML.
const healthcareArtwork = [
  {src:"/assets/affina/product-review/home-affina-points.svg",title:"Affina Home",width:1054,height:4096},
  {src:"/assets/affina/product-review/health-tab.png",title:"Health tab",width:600,height:4096},
];
const planDetails = salesAssistedFlow.find(screen => screen.src.endsWith("/mobile-02-product.png"));
const salesAssistedArtwork = salesAssistedFlow
  .filter(screen => screen !== planDetails)
  .map(({ stickyFooterHeight: _footer, ...screen }) => {
    if (screen.src.endsWith("/mobile-07-summary.png")) {
      return { ...screen, sampleData: true, src: "/assets/affina/product-review/family-mobile-original.png", width: 1170, height: 2913 };
    }
    return screen.src.endsWith("/mobile-08-payment.png") ? { ...screen, details: planDetails } : screen;
  });
const selfServiceArtwork = selfServiceFlow.map(({ stickyFooterHeight: _footer, ...screen }, index) =>
  index === 5 ? { ...screen, sampleData: true, src: "/assets/affina/product-review/family-web-original.png", width: 1280, height: 2504 } : screen);

function FamilyJourney() {
  return <figure className={styles.familyJourney} data-no-reveal="" aria-label="Family insurance purchase journey">
    <div className={styles.journeyStart}>Buy for multiple members</div>
    <div className={styles.journeyPaths}>
      <div><h3>Affina Pro</h3><p>Sales-assisted</p><span>Sales fills data</span><span>Sales prepares order</span><span>Customer confirms</span></div>
      <div><h3>Web App</h3><p>Self-service</p><span>Customer selects plan</span><span>Customer fills data</span><span>Customer completes info</span></div>
    </div>
    <div className={styles.journeyEnd}>Payment → Family policy</div>
  </figure>;
}

export function AffinaProductCaseStudy({ embedded = false }: { embedded?: boolean } = {}) {
  const clipId = useId();
  const [activePrototype, setActivePrototype] = useState<"consultation"|"survey"|"healthcare"|"pro"|"web"|null>(null);
  const closePrototype = useCallback(() => setActivePrototype(null), []);
  const Container = embedded ? "div" : "main";
  return <Container className={styles.page}>
    {!embedded && <CaseStudySectionNavigation heroId="affina-product-overview" sections={productSections} />}
    {!embedded && <ProjectCaseStudyHero id="affina-product-overview" title="Affina — Product Design [P2]" titleLines={["Affina —", "Product Design [P2]"]} role="Product Designer" scope="AI consultation, healthcare, family insurance" status="Design exploration" outcome="Web and mobile interfaces" colors={projectMeshPalettes.affina} backgroundSrc="/assets/affina-partner-flow/partner-thumbnail.png" appearance="light" summary="AI-assisted insurance consultation, healthcare discovery, and family insurance purchase across app and web." previousPart={{href:"/blog/affina",label:"Brand Rebuild [P1]"}} links={[{href:"https://www.affina.com.vn/ai/",label:"Affina AI",icon:"website"}]} alignHeroContent metadataWidth="wide"/>}
    <div className={`${styles.body} ${story.body}`}>
      <div className={`${styles.stack} ${story.stack}`}>
        <section id="affina-background" className={story.background} aria-labelledby="affina-background-title">
          <span className="project-section-marker">Context</span>
          <div className={story.overview}>
            <div><h2 className={styles.heading} id="affina-background-title">Helping people choose insurance</h2><p className={styles.intro}>The founder wanted to use AI to help people choose insurance and improve the overall customer experience. This was a new direction for Affina.</p></div>
            <div className={story.contribution}><h3>My design contribution</h3><p>AI-assisted insurance consultation, healthcare discovery, and family insurance purchase across app and web.</p><p>I mapped the consultation flow with Product, AI and IT, designed the screens, and refined the UI in code.</p></div>
          </div>
          <div className={story.audience} data-no-reveal="">
            <AffinaTargetAudience part="product" />
          </div>
        </section>
        <section className={`${styles.context} ${story.feedback}`} aria-labelledby="affina-context-title">
          <span className="project-section-marker">CS feedback</span>
          <h2 className={styles.heading} id="affina-context-title">High ratings, recurring task friction</h2>
          <p className={styles.intro}>Customer feedback collected by Affina’s CS team showed a 4.13/5 average, but almost 1 in 10 ratings were still 1–2 stars.</p>
          <dl className={styles.contextNumbers}><div><dt>Rated responses</dt><dd>{affinaCaseContext.experience.responses.toLocaleString("en-US")}</dd></div><div><dt>Average rating</dt><dd className={styles.ratingValue}><Star className={styles.ratingStar} aria-hidden="true"/>{affinaCaseContext.experience.mean}<small>/5</small></dd></div><div><dt className={styles.ratingLabel} aria-label="Rated 1–2 stars">Rated 1–2 <Star aria-hidden="true"/></dt><dd>{affinaCaseContext.experience.dissatisfiedPercent}%</dd></div></dl>
          <div className={story.findings}>
            <svg className={story.noteClip} aria-hidden="true" viewBox="0 0 24 40" fill="none" strokeLinecap="round">
              <defs>
                <linearGradient id={clipId} x1="0" y1="0" x2="0.35" y2="1">
                  <stop stopColor="#747d89" />
                  <stop offset=".24" stopColor="#e4e7ed" />
                  <stop offset=".46" stopColor="#929ba7" />
                  <stop offset=".73" stopColor="#f5f6f8" />
                  <stop offset="1" stopColor="#7c8591" />
                </linearGradient>
                <path id={`${clipId}-wire`} d="M20 11V29a8 8 0 0 1-16 0V9a6 6 0 0 1 12 0v18a4 4 0 0 1-8 0V12" />
              </defs>
              <use href={`#${clipId}-wire`} stroke="#737b86" strokeWidth="2.3" />
              <use href={`#${clipId}-wire`} stroke={`url(#${clipId})`} strokeWidth="1.6" />
              <use href={`#${clipId}-wire`} stroke="white" strokeOpacity=".75" strokeWidth=".55" transform="translate(-.35 -.35)" />
            </svg>
            <div>
              <h3 className={story.subIdeaHeading}><span className={story.subIdeaSign} aria-hidden="true"><CornerDownRight size={14} /></span><span>Where the friction appeared</span></h3>
              <p>Performance, bank details and verification were the three most frequent issue themes. Complex steps and language were a smaller, recurring theme.</p>
              <ul className={story.issueList}>
                {affinaCxEvidence.issues.slice(0, 4).map(issue => <li key={issue.label}>
                  <div><span>{issue.label}</span><strong>{issue.share}%</strong></div>
                  <span className={story.issueTrack} aria-hidden="true"><span style={{width:`${issue.share / 32 * 100}%`}}/></span>
                </li>)}
              </ul>
            </div>
            <div className={story.designConnection}>
              <h3 className={story.subIdeaHeading}><span className={story.subIdeaSign} aria-hidden="true"><CornerDownRight size={14} /></span><span>What this means for the design</span></h3>
              <p>Complex steps and language appeared in {affinaCxEvidence.issues[3].count} comments ({affinaCxEvidence.issues[3].share}%). This points to clarity as one area to investigate, alongside performance, bank details and verification.</p>
              <p>The consultation and purchase screens here use four focused questions, side-by-side plan comparison, and a family review with editable members.</p>
              <a className={styles.textLink} href="#affina-ai">See the consultation screens →</a>
            </div>
          </div>
        </section>
        <section id="affina-design" className={story.design} aria-labelledby="affina-ai-title">
          <section id="affina-ai" className={story.flowSection} aria-labelledby="affina-ai-title">
            <span className="project-section-marker">01 · AI consultation</span>
            <h2 className={styles.heading} id="affina-ai-title">AI-assisted insurance consultation</h2>
            <p className={styles.intro}>Four focused questions about the coverage the customer needs, followed by recommendations and a side-by-side plan comparison.</p>
            <div className={story.familySubFlows}>
              {["Mobile", "Web"].map(platform => {
                const web = platform === "Web";
                const matching = web ? 4 : 5;
                return (
                  <section key={platform} className={story.purchaseFlow} aria-label={platform}>
                    <h3 className={`${story.panelTitle} ${story.subIdeaHeading}`}>
                      <span className={story.subIdeaSign} aria-hidden="true"><CornerDownRight size={15} /></span>
                      {platform}
                    </h3>
                    <FlowScreens
                      screens={web ? webConsultationScreens : consultationScreens}
                      phases={[
                        { label: "Survey", startIndex: 0 },
                        { label: "Matching", startIndex: matching },
                        { label: "Recommend", startIndex: matching + 1 },
                        { label: "Compare", startIndex: matching + 2 },
                      ]}
                      web={web}
                    />
                    <button className={story.prototypeButton} type="button" aria-haspopup="dialog"
                      onClick={() => setActivePrototype(web ? "survey" : "consultation")}>See prototype ↗</button>
                  </section>
                );
              })}
            </div>
          </section>
          <section id="affina-healthcare" className={story.flowSection} aria-labelledby="affina-healthcare-title">
            <span className="project-section-marker">02 · Healthcare</span>
            <h2 className={styles.heading} id="affina-healthcare-title">Healthcare e-commerce</h2>
            <p className={styles.intro}>I explored how to organise Affina’s healthcare services using familiar shopping patterns.</p>
            <FlowScreens screens={healthcareArtwork}/>
            <button className={story.prototypeButton} type="button" onClick={()=>setActivePrototype("healthcare")}>See prototype ↗</button>
          </section>
          <section id="affina-family" className={story.flowSection} aria-labelledby="affina-family-title">
            <span className="project-section-marker">03 · Family purchase</span>
            <h2 className={styles.heading} id="affina-family-title">Family insurance purchase</h2>
            <p className={styles.intro}>One family policy needed to work across assisted sales and self-service.</p>
            <FamilyJourney />
            <div className={story.familySubFlows}>
              <section className={story.purchaseFlow} aria-labelledby="affina-pro-title">
                <h3 className={`${story.panelTitle} ${story.subIdeaHeading}`} id="affina-pro-title"><span className={story.subIdeaSign} aria-hidden="true"><CornerDownRight size={15} /></span><span>Sales-assisted · Affina Pro</span></h3>
                <p className={styles.intro}>Sales can build a family application while keeping every insured member visible and editable.</p>
                <FlowScreens
                  screens={salesAssistedArtwork}
                  phases={[
                    { label: "Sales fills data", startIndex: 0 },
                    { label: "Sales prepares order", startIndex: 4 },
                    { label: "Customer confirms", startIndex: 5 },
                    { label: "Payment", startIndex: 6 },
                  ]}
                />
                <button className={story.prototypeButton} type="button" onClick={()=>setActivePrototype("pro")}>See prototype ↗</button>
              </section>
              <section className={story.purchaseFlow} aria-labelledby="affina-web-title">
                <h3 className={`${story.panelTitle} ${story.subIdeaHeading}`} id="affina-web-title"><span className={story.subIdeaSign} aria-hidden="true"><CornerDownRight size={15} /></span><span>Self-service · Web App</span></h3>
                <p className={styles.intro}>Customers can choose a plan, add family members, and review the policy themselves.</p>
                <FlowScreens
                  screens={selfServiceArtwork}
                  phases={[
                    { label: "Customer selects plan", startIndex: 0 },
                    { label: "Customer fills data", startIndex: 3 },
                    { label: "Customer completes info", startIndex: 5 },
                    { label: "Payment", startIndex: 6 },
                  ]}
                  web
                />
                <button className={story.prototypeButton} type="button" onClick={()=>setActivePrototype("web")}>See prototype ↗</button>
              </section>
            </div>
          </section>
        </section>
        <section className={`${styles.impact} ${story.liveData}`} aria-labelledby="affina-impact-title">
          <span className="project-section-marker">Live product data</span>
          <div className={styles.impactHeader}>
            <h2 className={styles.heading} id="affina-impact-title">30-day web funnel snapshot</h2>
            <p>Measured on the earlier live web flow.</p>
          </div>
          <div className={styles.report} data-no-reveal="">
            <dl className={styles.impactNumbers}>
              <div><dt><Users aria-hidden="true"/>Users</dt><dd>1,567</dd></div>
              <div><dt><MousePointerClick aria-hidden="true"/>Sessions</dt><dd>2,046</dd></div>
              <div><dt><Eye aria-hidden="true"/>Page views</dt><dd>3,078</dd></div>
              <div><dt><UserPlus aria-hidden="true"/>Leads</dt><dd>29</dd></div>
              <div><dt><Target aria-hidden="true"/>Lead conversion</dt><dd>1.42%</dd></div>
            </dl>
            <div className={styles.impactContinuation}>
              <strong>61.4%</strong>
              <p>of sessions that reached recommendations continued to <span>Buy Now</span>.</p>
              <div className={styles.continuationBar} aria-hidden="true"><span style={{ width: "61.4%" }} /></div>
            </div>
          </div>
        </section>
      </div>
      {!embedded && <div className={styles.footer}><CaseStudyNextProjects currentHref="/blog/affina-product-design" id="affina-product-next"/></div>}
    </div>
    <AffinaPrototypeModal open={activePrototype!==null} title={activePrototype==="survey"?"AI consultation · Web":activePrototype==="consultation"?"AI consultation · Mobile":activePrototype==="healthcare"?"Healthcare e-commerce":activePrototype==="pro"?"Affina Pro":"Web App"} onClose={closePrototype}>
      {activePrototype==="survey" && <AffinaWebSurvey screens={webConsultationScreens} />}
      {activePrototype==="consultation" && <GuidedFlow screens={consultationScreens} />}
      {activePrototype==="healthcare" && <GuidedFlow screens={healthcareArtwork} />}
      {activePrototype==="pro" && <GuidedFlow screens={salesAssistedArtwork} />}
      {activePrototype==="web" && <GuidedFlow screens={selfServiceArtwork} web />}
    </AffinaPrototypeModal>
  </Container>;
}
