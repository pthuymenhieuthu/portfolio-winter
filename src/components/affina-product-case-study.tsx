"use client";

import { Star } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ProjectCaseStudyHero } from "@/components/project-case-study-hero";
import { projectMeshPalettes } from "@/components/project-mesh-gradient";
import { CaseStudyNextProjects } from "@/components/case-study-next-projects";
import { FounderVisionScene } from "./affina-showcase-scenes";
import { AffinaHealthcareShowcase } from "./affina-healthcare-showcase";
import { AffinaPrototypePlayground } from "./affina-prototype-playground";
import { AffinaPrototypeModal } from "./affina-prototype-modal";
import { PrototypePreview } from "./prototype-preview";
import { SilverDesktop, SilverPhone } from "./affina-brand-application";
import { ScreenFocusCarousel } from "./screen-focus-carousel";
import { salesAssistedFlow, selfServiceFlow } from "./affina-partner-flow-case-study";
import styles from "./affina-showcase.module.css";
import { affinaCaseContext } from "@/data/affina-case-context";
import { AffinaTargetAudience } from "./affina-target-audience";

const consultation = [
  { title:"Survey", detail:"Insurance type → Insured person → Monthly budget → Preferred insurers.", image:"03-monthly-budget", caption:"Four focused questions about the coverage the customer needs." },
  { title:"Recommend", detail:"Three best-fit plans with essential details upfront.", image:"06-recommendations", caption:"Recommended plans with price, core benefits and reasons to consider them." },
  { title:"Compare", detail:"Benefits and prices side by side before choosing a plan.", image:"07-comparison", caption:"A comparison table keeps benefit labels beside the selected plans." },
];

const consultationUrl = "https://www.affina.com.vn/ai/goi-y-bao-hiem/buoc-1/?platform=webview&affina_set_lang=en";

// Display original review artwork and avoid duplicating image footers in HTML.
const salesAssistedArtwork = salesAssistedFlow.map(({ stickyFooterHeight: _footer, ...screen }, index) =>
  index === 6 ? { ...screen, src: "/assets/affina/product-review/family-mobile-original.png", width: 1170, height: 2913 } : screen);
const selfServiceArtwork = selfServiceFlow.map(({ stickyFooterHeight: _footer, ...screen }, index) =>
  index === 5 ? { ...screen, src: "/assets/affina/product-review/family-web-original.png", width: 1280, height: 2504 } : screen);

function FamilyJourney() {
  return <figure className={styles.familyJourney} aria-label="Family insurance purchase journey">
    <div className={styles.journeyStart}>Buy for multiple members</div>
    <div className={styles.journeyPaths}>
      <div><h3>Affina Pro</h3><p>Sales-assisted</p><span>Sales fills data</span><span>Sales prepares order</span><span>Customer confirms</span></div>
      <div><h3>Web App</h3><p>Self-service</p><span>Customer selects plan</span><span>Customer fills data</span><span>Customer completes info</span></div>
    </div>
    <div className={styles.journeyEnd}>Payment → Family policy</div>
  </figure>;
}

export function AffinaPlayground({onOpen}:{onOpen:()=>void}) {
  return <div className={styles.playgroundSection}>
    <AffinaPrototypePlayground id="affina-playground">
    <PrototypePreview onOpen={onOpen} className={styles.desktopPreview}>
      <SilverDesktop screenLabel="Affina AI consultation preview">
        <iframe className={`${styles.desktopIframe} ${styles.previewFrame}`} src="/api/affina-preview/goi-y-bao-hiem/buoc-1/?platform=webview" title="Affina AI insurance consultation preview" loading="lazy" tabIndex={-1} aria-hidden="true" />
      </SilverDesktop>
    </PrototypePreview>
    </AffinaPrototypePlayground>
    <a className={styles.projectCta} href={consultationUrl} target="_blank" rel="noopener noreferrer">Open Affina AI →</a>
  </div>;
}

export function AffinaProductCaseStudy({ embedded = false }: { embedded?: boolean } = {}) {
  const consultationGrid = useRef<HTMLDivElement>(null);
  const [consultationStep, setConsultationStep] = useState(0);
  const [consultationPaused, setConsultationPaused] = useState(false);
  const consultationId = useId();
  const [consultationDevice, setConsultationDevice] = useState<{width:number;height:number}>();
  const [activePrototype, setActivePrototype] = useState<"ai"|"healthcare"|"pro"|"web"|null>(null);
  const closePrototype = useCallback(() => setActivePrototype(null), []);
  useLayoutEffect(() => {
    const phone = consultationGrid.current?.querySelector("figure[data-active='true'] [data-consultation-phone]");
    if (!phone) return;
    const resize = () => { const {width,height}=phone.getBoundingClientRect(); setConsultationDevice({width,height}); };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(phone);
    return () => observer.disconnect();
  }, [consultationStep]);
  useEffect(() => {
    const grid = consultationGrid.current;
    if (!grid) return;
    const mobile = window.matchMedia("(max-width: 900px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const updateAutoplay = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
      if (visible && !consultationPaused && !reducedMotion.matches && !document.hidden) {
        timer = setInterval(() => setConsultationStep(step => (step + 1) % consultation.length), mobile.matches ? 1000 : 3000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAutoplay();
    }, { threshold: 0.25 });
    observer.observe(grid);
    mobile.addEventListener("change", updateAutoplay);
    reducedMotion.addEventListener("change", updateAutoplay);
    document.addEventListener("visibilitychange", updateAutoplay);
    return () => {
      if (timer) clearInterval(timer);
      observer.disconnect();
      mobile.removeEventListener("change", updateAutoplay);
      reducedMotion.removeEventListener("change", updateAutoplay);
      document.removeEventListener("visibilitychange", updateAutoplay);
    };
  }, [consultationPaused]);
  const Container = embedded ? "div" : "main";
  return <Container className={styles.page}>
    {!embedded && <ProjectCaseStudyHero id="affina-product-overview" title="Affina — Product Design [P2]" titleLines={["Affina —", "Product Design [P2]"]} role="Product Designer" scope="AI consultation, healthcare, family insurance" status="Design exploration" outcome="Web and mobile interfaces" colors={projectMeshPalettes.affina} backgroundSrc="/assets/affina-partner-flow/partner-thumbnail.png" appearance="light" summary="AI-assisted insurance consultation, healthcare discovery, and family insurance purchase across app and web." previousPart={{href:"/blog/affina",label:"Brand Rebuild [P1]"}} links={[{href:"https://www.affina.com.vn/ai/",label:"Affina AI",icon:"website"}]} alignHeroContent metadataWidth="wide"/>}
    <div className={styles.body}>
      <div className={styles.stack}>
        <AffinaTargetAudience part="product" />
        <section className={styles.context} aria-labelledby="affina-context-title"><span className="project-section-marker">Context</span><h2 className={styles.heading} id="affina-context-title">Customer experience context</h2><dl className={styles.contextNumbers}><div><dt>Rated responses</dt><dd>{affinaCaseContext.experience.responses.toLocaleString("en-US")}</dd></div><div><dt>Average rating</dt><dd className={styles.ratingValue}><Star className={styles.ratingStar} aria-hidden="true"/>{affinaCaseContext.experience.mean}<small>/5</small></dd></div><div><dt className={styles.ratingLabel} aria-label="Rated 1–2 stars">Rated 1–2 <Star aria-hidden="true"/></dt><dd>{affinaCaseContext.experience.dissatisfiedPercent}%</dd></div></dl><p className={styles.source}>{affinaCaseContext.experience.source} · {affinaCaseContext.experience.period}<br/>{affinaCaseContext.experience.collection}. App-wide feedback; these figures do not measure the consultation screens below.</p></section>
        <section className={styles.row} aria-labelledby="affina-founder-vision-title">
          <div className={styles.copy}><span className="project-section-marker">Direction</span><h2 id="affina-founder-vision-title">The founder’s vision</h2><p>The founder wanted to use AI to help people choose insurance and improve the overall customer experience. This was a new direction for Affina.</p></div>
          <FounderVisionScene/>
        </section>
        <section id="affina-ai" aria-labelledby="affina-ai-title">
          <div className={styles.row}>
            <div className={styles.copy}><span className="project-section-marker">01 · AI consultation</span><h2 id="affina-ai-title">AI-assisted insurance consultation</h2><p>I mapped the consultation flow with Product, AI and IT, designed the screens, and refined the UI in code.</p></div>
          </div>
          <div className={styles.screenGrid} ref={consultationGrid} aria-label="Consultation flow">
            <div className={styles.consultationSteps} role="tablist" aria-label="Consultation flow steps">
              {consultation.map((step, index) => <button type="button" role="tab" key={step.image}
                id={`${consultationId}-tab-${index}`} aria-controls={`${consultationId}-panel-${index}`}
                aria-selected={consultationStep === index} tabIndex={consultationStep === index ? 0 : -1}
                onClick={() => { setConsultationStep(index); setConsultationPaused(true); }}
                onKeyDown={event => {
                  const next = event.key === "ArrowRight" ? (index + 1) % consultation.length
                    : event.key === "ArrowLeft" ? (index + consultation.length - 1) % consultation.length
                    : event.key === "Home" ? 0 : event.key === "End" ? consultation.length - 1 : null;
                  if (next === null) return;
                  event.preventDefault();
                  const tab = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next];
                  tab?.focus(); tab?.click();
                }}>{step.title}</button>)}
            </div>
            {consultation.map((step, index)=><figure key={step.image} data-active={consultationStep === index} hidden={consultationStep !== index}
              role="tabpanel" id={`${consultationId}-panel-${index}`} aria-labelledby={`${consultationId}-tab-${index}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className={styles.consultationPhone} data-consultation-phone><SilverPhone src={`/assets/affina/ai-journey/${step.image}.webp`} alt={`Affina ${step.title.toLowerCase()} screen`}/></div><figcaption>{step.caption}</figcaption>
          </figure>)}</div>
          <AffinaPlayground onOpen={() => setActivePrototype("ai")}/>
        </section>
        <section id="affina-healthcare" aria-labelledby="affina-healthcare-title">
          <div className={styles.sectionIntro}><span className="project-section-marker">02 · Healthcare</span><h2 className={styles.heading} id="affina-healthcare-title">Healthcare e-commerce</h2><p>I explored how to organise Affina’s healthcare services using familiar shopping patterns.</p></div>
          <AffinaPrototypePlayground><PrototypePreview onOpen={() => setActivePrototype("healthcare")} className={styles.healthcarePreview}><AffinaHealthcareShowcase referenceDevice={consultationDevice}/></PrototypePreview></AffinaPrototypePlayground>
        </section>
        <section id="affina-family" aria-labelledby="affina-family-title">
          <div className={styles.copy}><span className="project-section-marker">03 · Family purchase</span><h2 id="affina-family-title">Family insurance purchase</h2><p className={styles.intro}>One family policy needed to work across assisted sales and self-service.</p></div>
          <FamilyJourney />
          <p className={styles.source}>Sample data</p>
          <div className={styles.familySolutions}>
            <div><span className="project-section-marker">03.1 · Sales assisted</span><h3>Affina Pro</h3><p>Sales can build a family application while keeping every insured member visible and editable.</p>
              <AffinaPrototypePlayground><PrototypePreview onOpen={() => setActivePrototype("pro")} className={styles.proPreview}><SilverPhone src={salesAssistedArtwork[6].src} alt="Affina Pro family review screen"/></PrototypePreview></AffinaPrototypePlayground>
            </div>
            <div><span className="project-section-marker">03.2 · Self service</span><h3>Web App</h3><p>Customers can choose a plan, add family members, and review the policy themselves.</p>
              <AffinaPrototypePlayground><PrototypePreview onOpen={() => setActivePrototype("web")} className={styles.desktopPreview}><SilverDesktop>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={selfServiceArtwork[5].src} alt="Web App family review screen" width={selfServiceArtwork[5].width} height={selfServiceArtwork[5].height}/></SilverDesktop></PrototypePreview></AffinaPrototypePlayground>
            </div>
          </div>
        </section>
        <section className={styles.impact} aria-labelledby="affina-impact-title">
          <span className="project-section-marker">Impact</span>
          <div className={styles.impactHeader}>
            <h2 className={styles.heading} id="affina-impact-title">30-day web funnel snapshot</h2>
            <p>Measured on the earlier live web flow. These figures do not measure the newer screens shown above.</p>
          </div>
          <dl className={styles.impactNumbers}>
            <div><dd>1,567</dd><dt>Users</dt></div>
            <div><dd>2,046</dd><dt>Sessions</dt></div>
            <div><dd>3,078</dd><dt>Page views</dt></div>
            <div><dd>29</dd><dt>Leads</dt></div>
            <div><dd>1.42%</dd><dt>Lead conversion</dt></div>
          </dl>
          <div className={styles.impactContinuation}>
            <strong>61.4%</strong>
            <p>of sessions that reached recommendations continued to <span>Buy Now</span>.</p>
          </div>
        </section>
      </div>
      {!embedded && <div className={styles.footer}><CaseStudyNextProjects currentHref="/blog/affina-product-design" id="affina-product-next"/></div>}
    </div>
    <AffinaPrototypeModal open={activePrototype!==null} title={activePrototype==="ai"?"AI-assisted insurance consultation":activePrototype==="healthcare"?"Healthcare e-commerce":activePrototype==="pro"?"Affina Pro":"Web App"} onClose={closePrototype}>
      {activePrototype==="ai" && <iframe src="/api/affina-preview/goi-y-bao-hiem/buoc-1/?platform=webview" title="Affina AI insurance consultation" />}
      {activePrototype==="healthcare" && <AffinaHealthcareShowcase referenceDevice={consultationDevice} interactive modal/>}
      {activePrototype==="pro" && <ScreenFocusCarousel screens={salesAssistedArtwork} device="mobile" fit="scroll" autoplay={false} label="Affina Pro screens" />}
      {activePrototype==="web" && <ScreenFocusCarousel screens={selfServiceArtwork} device="web" fit="scroll" autoplay={false} label="Affina Web App screens" />}
    </AffinaPrototypeModal>
  </Container>;
}
