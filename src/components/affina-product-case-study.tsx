"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { CaseStudyBubbleIconButton } from "./case-study-bubble-icon-button";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ProjectCaseStudyHero } from "@/components/project-case-study-hero";
import { projectMeshPalettes } from "@/components/project-mesh-gradient";
import { CaseStudyNextProjects } from "@/components/case-study-next-projects";
import { FounderVisionScene } from "./affina-showcase-scenes";
import { AffinaHealthcareShowcase } from "./affina-healthcare-showcase";
import { AffinaPrototypeModal } from "./affina-prototype-modal";
import { SilverDesktop, SilverPhone } from "./affina-brand-application";
import { ScreenFocusCarousel } from "./screen-focus-carousel";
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

function FlowScreens({screens, web = false}: {screens: readonly {src:string;title:string;width:number;height:number}[];web?:boolean}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(0);
  const activeRef = useRef(active);
  activeRef.current = active;
  const targetRef = useRef<number | null>(null);
  const [playing,setPlaying] = useState(true);
  const [interacting,setInteracting] = useState(false);
  const id = useId();
  const move = useCallback((index:number) => {
    const element=track.current;
    if(!element) return;
    const jump = Math.abs(index-activeRef.current)>1;
    targetRef.current=index;
    activeRef.current=index;
    setActive(index);
    element.scrollTo({left:index*element.clientWidth,behavior:jump || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  },[]);
  useEffect(()=>{
    const element=root.current;
    if(!element || !playing || interacting) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer:ReturnType<typeof setInterval>|undefined;
    let visible=false;
    const update=()=>{
      if(timer) clearInterval(timer);
      timer=undefined;
      if(visible && !document.hidden && !reduced.matches) timer=setInterval(()=>{
        const rail=track.current;
        if(rail) move((activeRef.current+1)%screens.length);
      },3500);
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();},{threshold:.35});
    observer.observe(element);
    reduced.addEventListener("change",update);
    document.addEventListener("visibilitychange",update);
    return ()=>{if(timer) clearInterval(timer);observer.disconnect();reduced.removeEventListener("change",update);document.removeEventListener("visibilitychange",update);};
  },[playing,interacting,move,screens.length]);
  useEffect(()=>{
    const rail=track.current;
    if(!rail) return;
    const observer=new ResizeObserver(()=>{rail.scrollLeft=activeRef.current*rail.clientWidth;});
    observer.observe(rail);
    return ()=>observer.disconnect();
  },[]);
  return <div ref={root} className={story.flowStage} onMouseEnter={()=>setInteracting(true)} onMouseLeave={()=>setInteracting(false)} onFocusCapture={()=>setInteracting(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setInteracting(false);}}>
    <div ref={track} id={id} className={story.screenTrack} onPointerDown={()=>{setPlaying(false);targetRef.current=null;}} onScroll={event=>{
      const rail=event.currentTarget;
      if(targetRef.current!==null){
        if(Math.abs(rail.scrollLeft-targetRef.current*rail.clientWidth)<1) targetRef.current=null;
        return;
      }
      const next=Math.max(0,Math.min(screens.length-1,Math.round(rail.scrollLeft/rail.clientWidth)));
      activeRef.current=next;
      setActive(next);
    }}>
      {screens.map((screen,index)=><figure key={screen.src} className={story.screenSlide} aria-label={`${index+1}. ${screen.title}`}>
        {web ? <SilverDesktop className={story.flowDesktop} screenLabel={`Scroll ${screen.title}`}>
          <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height} unoptimized className={story.deviceArtwork} sizes="(max-width:600px) 80vw, 480px"/>
        </SilverDesktop> : <SilverPhone className={story.flowPhone} alt={screen.title}>
          <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height} unoptimized className={story.deviceArtwork} sizes="220px"/>
        </SilverPhone>}
      </figure>)}
    </div>
    <p className={story.screenCaption}>{screens[active].title}</p>
    <div className={story.screenControls}>
      <CaseStudyBubbleIconButton aria-label="Previous screen" onClick={()=>{setPlaying(false);move((activeRef.current+screens.length-1)%screens.length);}}><ChevronLeft size={18} aria-hidden="true"/></CaseStudyBubbleIconButton>
      <div className={story.pagination}>
        <span>{active+1} / {screens.length}</span>
        <div className={story.screenDots} aria-label="Choose screen">
          {screens.map((screen,index)=><button type="button" key={screen.src} aria-label={`Show ${screen.title}`} aria-current={active===index ? "true" : undefined} onClick={()=>{setPlaying(false);move(index);}}><span/></button>)}
        </div>
      </div>
      <CaseStudyBubbleIconButton aria-label="Next screen" onClick={()=>{setPlaying(false);move((activeRef.current+1)%screens.length);}}><ChevronRight size={18} aria-hidden="true"/></CaseStudyBubbleIconButton>
      <CaseStudyBubbleIconButton aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={()=>{setPlaying(!playing);setInteracting(false);}}>{playing ? <Pause size={16} aria-hidden="true"/> : <Play size={16} aria-hidden="true"/>}</CaseStudyBubbleIconButton>
    </div>
  </div>;
}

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

export function AffinaProductCaseStudy({ embedded = false }: { embedded?: boolean } = {}) {
  const [activePrototype, setActivePrototype] = useState<"healthcare"|"pro"|"web"|null>(null);
  const closePrototype = useCallback(() => setActivePrototype(null), []);
  const Container = embedded ? "div" : "main";
  return <Container className={styles.page}>
    {!embedded && <ProjectCaseStudyHero id="affina-product-overview" title="Affina — Product Design [P2]" titleLines={["Affina —", "Product Design [P2]"]} role="Product Designer" scope="AI consultation, healthcare, family insurance" status="Design exploration" outcome="Web and mobile interfaces" colors={projectMeshPalettes.affina} backgroundSrc="/assets/affina-partner-flow/partner-thumbnail.png" appearance="light" summary="AI-assisted insurance consultation, healthcare discovery, and family insurance purchase across app and web." previousPart={{href:"/blog/affina",label:"Brand Rebuild [P1]"}} links={[{href:"https://www.affina.com.vn/ai/",label:"Affina AI",icon:"website"}]} alignHeroContent metadataWidth="wide"/>}
    <div className={`${styles.body} ${story.body}`}>
      <nav className={story.contents} aria-label="Affina case study sections">
        <a href="#affina-background">Context</a>
        <a href="#affina-context-title">CS feedback</a>
        <a href="#affina-design">Design</a>
        <a href="#affina-impact-title">Live data</a>
      </nav>
      <div className={`${styles.stack} ${story.stack}`}>
        <section id="affina-background" className={story.background} aria-labelledby="affina-background-title">
          <span className="project-section-marker">Context</span>
          <div className={story.overview}>
            <div><h2 className={styles.heading} id="affina-background-title">Helping people choose insurance</h2><p className={styles.intro}>The founder wanted to use AI to help people choose insurance and improve the overall customer experience. This was a new direction for Affina.</p></div>
            <div className={story.contribution}><h3>My design contribution</h3><p>AI-assisted insurance consultation, healthcare discovery, and family insurance purchase across app and web.</p><p>I mapped the consultation flow with Product, AI and IT, designed the screens, and refined the UI in code.</p></div>
          </div>
          <details className={story.disclosure}>
            <summary>Audience &amp; direction</summary>
            <div className={story.expanded}>
              <AffinaTargetAudience part="product" />
              <div className={story.founder}><FounderVisionScene /></div>
            </div>
          </details>
        </section>
        <section className={`${styles.context} ${story.feedback}`} aria-labelledby="affina-context-title">
          <span className="project-section-marker">CS feedback</span>
          <h2 className={styles.heading} id="affina-context-title">High ratings, recurring task friction</h2>
          <p className={styles.intro}>Customer feedback collected by Affina’s CS team showed a 4.13/5 average, but almost 1 in 10 ratings were still 1–2 stars.</p>
          <dl className={styles.contextNumbers}><div><dt>Rated responses</dt><dd>{affinaCaseContext.experience.responses.toLocaleString("en-US")}</dd></div><div><dt>Average rating</dt><dd className={styles.ratingValue}><Star className={styles.ratingStar} aria-hidden="true"/>{affinaCaseContext.experience.mean}<small>/5</small></dd></div><div><dt className={styles.ratingLabel} aria-label="Rated 1–2 stars">Rated 1–2 <Star aria-hidden="true"/></dt><dd>{affinaCaseContext.experience.dissatisfiedPercent}%</dd></div></dl>
          <p className={styles.source}>CS dashboard · {affinaCaseContext.experience.period} · Existing-product ratings, not redesign outcomes.</p>
          <div className={story.findings}>
            <div>
              <h3>Where the friction appeared</h3>
              <p>Performance, bank details and verification were the three most frequent issue themes. Complex steps and language were a smaller, recurring theme.</p>
              <ul className={story.issueList}>
                {affinaCxEvidence.issues.slice(0, 4).map(issue => <li key={issue.label}>
                  <div><span>{issue.label}</span><strong>{issue.share}%</strong></div>
                  <span className={story.issueTrack} aria-hidden="true"><span style={{width:`${issue.share / 32 * 100}%`}}/></span>
                </li>)}
              </ul>
              <p className={story.issueSource}>Earlier CS snapshot · {affinaCxEvidence.reviewedAt} · Percentages use the {affinaCxEvidence.issueSummaryComments}-comment issue summary. Themes overlap.</p>
            </div>
            <div className={story.designConnection}>
              <h3>What this means for the design</h3>
              <p>Complex steps and language appeared in {affinaCxEvidence.issues[3].count} comments ({affinaCxEvidence.issues[3].share}%). This points to clarity as one area to investigate, alongside performance, bank details and verification.</p>
              <p>The consultation and purchase screens here use four focused questions, side-by-side plan comparison, and a family review with editable members.</p>
              <a className={styles.textLink} href="#affina-ai">See the consultation screens →</a>
              <p className={story.scopeNote}>These screens cover consultation and purchase. The CS feedback concerns the wider claim experience; it does not establish that these designs resolved the reported issues.</p>
            </div>
          </div>
        </section>
        <section id="affina-design" className={story.design} aria-labelledby="affina-ai-title">
          <section id="affina-ai" className={story.flowSection} aria-labelledby="affina-ai-title">
            <span className="project-section-marker">01 · AI consultation</span>
            <h2 className={styles.heading} id="affina-ai-title">AI-assisted insurance consultation</h2>
            <p className={styles.intro}>Four focused questions about the coverage the customer needs, followed by recommendations and a side-by-side plan comparison.</p>
            <ol className={story.flowRoute} aria-label="Consultation flow">{["Survey","Matching","Recommend","Compare"].map(step=><li key={step}>{step}</li>)}</ol>
            <FlowScreens screens={consultationScreens}/>
            <a className={story.prototypeButton} href={consultationUrl} target="_blank" rel="noopener noreferrer">See prototype ↗</a>
          </section>
          <section id="affina-healthcare" className={story.flowSection} aria-labelledby="affina-healthcare-title">
            <span className="project-section-marker">02 · Healthcare</span>
            <h2 className={styles.heading} id="affina-healthcare-title">Healthcare e-commerce</h2>
            <p className={styles.intro}>I explored how to organise Affina’s healthcare services using familiar shopping patterns.</p>
            <FlowScreens screens={[
              {src:"/assets/affina/product-review/home-prelogin.png",title:"Affina Home",width:1054,height:4096},
              {src:"/assets/affina/product-review/health-tab.png",title:"Health tab",width:600,height:4096},
            ]}/>
            <button className={story.prototypeButton} type="button" onClick={()=>setActivePrototype("healthcare")}>See prototype ↗</button>
          </section>
          <section id="affina-family" className={story.flowSection} aria-labelledby="affina-family-title">
            <span className="project-section-marker">03 · Family purchase</span>
            <h2 className={styles.heading} id="affina-family-title">Family insurance purchase</h2>
            <p className={styles.intro}>One family policy needed to work across assisted sales and self-service.</p>
            <details className={story.disclosure}><summary>Compare the two purchase journeys</summary><div className={story.expanded}><FamilyJourney /></div></details>
            <p className={styles.source}>Sample data</p>
            <section className={story.purchaseFlow} aria-labelledby="affina-pro-title">
              <h3 className={story.panelTitle} id="affina-pro-title">Sales-assisted · Affina Pro</h3>
              <p className={styles.intro}>Sales can build a family application while keeping every insured member visible and editable.</p>
              <ol className={story.flowRoute} aria-label="Sales-assisted flow">{["Sales fills data","Sales prepares order","Customer confirms","Payment"].map(step=><li key={step}>{step}</li>)}</ol>
              <FlowScreens screens={salesAssistedArtwork}/>
              <button className={story.prototypeButton} type="button" onClick={()=>setActivePrototype("pro")}>See prototype ↗</button>
            </section>
            <section className={story.purchaseFlow} aria-labelledby="affina-web-title">
              <h3 className={story.panelTitle} id="affina-web-title">Self-service · Web App</h3>
              <p className={styles.intro}>Customers can choose a plan, add family members, and review the policy themselves.</p>
              <ol className={story.flowRoute} aria-label="Self-service flow">{["Customer selects plan","Customer fills data","Customer completes info","Payment"].map(step=><li key={step}>{step}</li>)}</ol>
              <FlowScreens screens={selfServiceArtwork} web/>
              <button className={story.prototypeButton} type="button" onClick={()=>setActivePrototype("web")}>See prototype ↗</button>
            </section>
          </section>
        </section>
        <section className={`${styles.impact} ${story.liveData}`} aria-labelledby="affina-impact-title">
          <span className="project-section-marker">Live product data</span>
          <div className={styles.impactHeader}>
            <h2 className={styles.heading} id="affina-impact-title">30-day web funnel snapshot</h2>
            <p>Measured on the earlier live web flow. These figures do not measure the newer screens shown above.</p>
          </div>
          <dl className={`${styles.impactNumbers} ${story.metrics}`}>
            <div><dd>2,046</dd><dt>Sessions</dt></div>
            <div><dd>29</dd><dt>Leads</dt></div>
            <div><dd>1.42%</dd><dt>Lead conversion</dt></div>
          </dl>
          <details className={story.disclosure}><summary>More funnel data</summary><div className={story.expanded}>
          <dl className={`${styles.impactNumbers} ${story.extraMetrics}`}><div><dd>1,567</dd><dt>Users</dt></div><div><dd>3,078</dd><dt>Page views</dt></div></dl>
          <div className={styles.impactContinuation}>
            <strong>61.4%</strong>
            <p>of sessions that reached recommendations continued to <span>Buy Now</span>.</p>
          </div>
          </div></details>
        </section>
      </div>
      {!embedded && <div className={styles.footer}><CaseStudyNextProjects currentHref="/blog/affina-product-design" id="affina-product-next"/></div>}
    </div>
    <AffinaPrototypeModal open={activePrototype!==null} title={activePrototype==="healthcare"?"Healthcare e-commerce":activePrototype==="pro"?"Affina Pro":"Web App"} onClose={closePrototype}>
      {activePrototype==="healthcare" && <AffinaHealthcareShowcase interactive modal/>}
      {activePrototype==="pro" && <ScreenFocusCarousel screens={salesAssistedArtwork} device="mobile" fit="scroll" autoplay={false} label="Affina Pro screens" />}
      {activePrototype==="web" && <ScreenFocusCarousel screens={selfServiceArtwork} device="web" fit="scroll" autoplay={false} label="Affina Web App screens" />}
    </AffinaPrototypeModal>
  </Container>;
}
