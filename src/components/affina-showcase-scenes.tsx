import { CaseStudyScrollHighlight } from "./case-study-scroll-highlight";
import styles from "./affina-showcase.module.css";
import persona from "./affina-persona-board.module.css";

export function SystemUpdateScene() {
  return <svg className={styles.sketch} viewBox="0 0 920 370" role="img" aria-label="Updating the design system, documenting changes, and notifying developers">
    <g stroke="#192022" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <g transform="rotate(-5 158 163)">
        <path d="M43 64h227v207H43z" fill="white" stroke="none"/>
        <path d="M65 88h180v152H65zM65 109h180M105 110v130"/>
        <circle cx="76" cy="99" r="1.5" fill="#192022"/><circle cx="84" cy="99" r="1.5" fill="#192022"/>
        <path d="M76 125h18m-18 10h13m-13 25h18m-18 10h13M119 125h35v32h-35zM169 125h61m-61 10h46m-46 11h52M119 176h111m-111 11h76m-76 18h111m-111 11h86"/>
        <path d="M133 139l8 8 17-20" strokeWidth="1"/>
      </g>
      <g transform="rotate(4 461 159)">
        <path d="M365 69l183 1-1 213-184-1z" fill="white" stroke="none"/>
        <path d="M385 99h139M386 106h85M387 133h10v10h-10zM390 136l3 3 7-9M408 135h101m-101 11h78M387 166h10v10h-10zM390 169l3 3 7-9M408 168h105m-105 11h86M386 207h128m-128 11h88m-88 11h112"/>
        <path d="M520 205l8-24 7 3-8 24-8 9z" fill="#192022"/>
      </g>
      <path d="M268 146q33-25 76-1m-13-13l15 14-20 3M551 166q43-34 84-4m-11-16l13 17-21 1"/>
      <g transform="rotate(-4 746 173)">
        <path d="M653 75h191v174H653z" fill="white" stroke="none"/>
        <path d="M675 94h146v98H675zM684 104h128v76H684zM666 202h163l13 12H655zM705 151l-10-10 11-10m29 0l11 10-10 10m-14-23l-6 28"/>
        <path d="M763 118h36v27h-36zM763 118l18 14 18-14"/>
        <path d="M774 153l5 5 10-11" strokeWidth="1"/>
      </g>
      <g transform="rotate(7 856 263)">
        <path d="M822 212h66v100h-66z" fill="white" stroke="none"/>
        <path d="M853 226c-9-1-11 16-2 18 10 2 14-16 2-18Zm-3 22-8 15-12 9 3 4 15-8 3-9-1 23-6 22h5l7-20 7 20h5l-8-28 1-16 11 12 4-3-15-19Z" fill="#192022" stroke="none"/>
      </g>
      <path d="M176 299q245 53 478-14" strokeDasharray="5 10"/>
      <path d="M645 282l13 1-8 11"/>
    </g>
    <g fill="#192022" fontFamily="var(--font-krub),sans-serif" fontSize="24">
      <text x="63" y="42" transform="rotate(-4 63 42)">Update the system</text>
      <text x="361" y="47" transform="rotate(3 361 47)">Document changes</text>
      <text x="654" y="51" transform="rotate(-3 654 51)">Notify developers</text>
    </g>
  </svg>;
}

export function CollaborationScene() {
  return <svg className={styles.sketch} viewBox="0 0 720 430" role="img" aria-label="Mapping the consultation flow, designing screens and refining the interface in code with Product, AI and IT teams, including business analysts and developers">
    <g fill="none" stroke="#192022" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path fill="white" stroke="none" d="M67 111l162-26 23 224-161 24zM284 71l168 14-14 237-168-15zM512 115l157-11 15 218-158 10z"/>
      <path d="M95 154l101-15m-97 28l70-10M110 204l28-4 5 33-29 3zM172 196l29-4 5 33-30 4zM144 215l23-3m-9-6l9 6-7 9M122 253l74-9m-66 20l60-8"/>
      <path d="M305 116l120 10-12 161-119-10zM305 151l115 10M315 135l23 2m10 1l21 2M312 178l88 7m-90 12l60 5m-63 25l85 7m-82 9l82 7M310 259l62 5"/>
      <path d="M541 146l105-8 9 139-106 7zM543 168l104-7M577 187l-17 16 20 13m31-31l20 13-17 17m-18-33l-6 38M561 245l73-5m-71 13l43-3"/>
      <path d="M202 71q27-38 74-10m-12-16l13 16-20 5M449 40q28-35 60-5m-13-16l14 17-21 1"/>
    </g>
    <g fill="#192022" fontFamily="var(--font-krub),sans-serif" fontSize="23"><text transform="translate(85 102) rotate(-9)">Map the flow</text><text transform="translate(295 64) rotate(5)">Design the screens</text><text transform="translate(508 96) rotate(-4)">Refine in code</text><text x="235" y="398">Product, AI &amp; IT teams</text><text x="237" y="426" fontSize="17">Business analysts &amp; developers</text></g>
  </svg>;
}

function FounderVisionScene() {
  return <>
    <div className={persona.founder}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={persona.portrait} src="/assets/affina/brand-rebuild/lead.png" alt="" />
      <span>Affina founder</span>
    </div>
    <h3 className={persona.outcome}>
      <CaseStudyScrollHighlight>AI-assisted</CaseStudyScrollHighlight>{" "}
      <span>insurance flow</span>
    </h3>
    <svg className={persona.screen} viewBox="0 0 172 138" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="10" width="154" height="103" rx="5" fill="white"/>
        <path d="M6 28h154M16 19h3m6 0h3m54 94v13m-24 0h49"/>
        <path d="M19 43h32v53H19zM66 43h33v53H66zM26 54h17m-17 8h12m35-8h18m-18 8h11"/>
        <rect x="112" y="39" width="36" height="61" rx="2" fill="#ffe58a"/>
        <path d="m120 67 8 8 13-18" strokeWidth="2"/>
      </g>
    </svg>
    <svg className={persona.links} viewBox="0 0 720 460" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" aria-hidden="true">
      <g opacity=".4">
        <path d="M223 59C235 44 253 41 273 48M265 40q4 5 8 8l-12 2"/>
        <path d="M410 150C431 165 471 163 496 142M484 144l12-2-4 11"/>
        <path d="M478 405c29 8 55 6 81-10" strokeDasharray="3 6"/>
        <path d="M548 395l11-1-5 10"/>
      </g>
      <path opacity=".78" d="M560 199C544 250 460 216 430 279M428 265l2 14 12-7M165 349C179 332 202 331 223 342M217 332l6 10-13 1"/>
      <path opacity=".65" d="M470 289l4-10m4 15 10-6m-27 0-2-8"/>
    </svg>
    <svg className={persona.mobileLinks} viewBox="0 0 340 504" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" aria-hidden="true">
      <path opacity=".45" d="M125 89C134 68 150 57 172 62M166 56l6 6-9 2M237 107q6 16 26 22m-5-7 5 7-9 1M286 398q18 15 5 35m-1-9 1 9 8-4"/>
      <path opacity=".78" d="M263 264q-2 19-26 33m4-9-4 9 10-1M99 333q11-17 35-8m-5-7 5 7-9 1"/>
    </svg>
  </>;
}

export function LeadScene() {
  return <div className={styles.leadVisual} role="img" aria-label="Affina founder beside the new Affina logo and three layers representing insurance, healthcare and finance">
    {/* The supplied portrait remains intact; collage styling is applied in the page. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={styles.leadPhoto} src="/assets/affina/brand-rebuild/lead.png" alt="" />
    <svg className={styles.leadInk} viewBox="0 0 650 430" aria-hidden="true">
      <defs>
        <filter id="affina-founder-sticker" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="outline"/>
          <feFlood floodColor="white" result="paper"/>
          <feComposite in="paper" in2="outline" operator="in" result="whiteOutline"/>
          <feMerge><feMergeNode in="whiteOutline"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <g fill="none" stroke="#192022" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path fill="white" stroke="none" d="M348 105l177-20 19 171-177 20z"/>
        <path d="M377 150l93-10m-96 17l66-7"/>
        <path fill="white" d="M412 258l175 3-2 34-174-2zM425 302l175-2 1 34-176 2zM414 345l175 3-1 34-175-2z"/>
        <path d="M222 58C264 59 291 88 279 116m-3-16l3 16 14-7M316 223q13-20 43-20m-9-8l11 8-11 8"/>
      </g>
      <image href="/assets/affina/brand-rebuild/affina-horizontal.svg" x="384" y="169" width="124" height="32.062" preserveAspectRatio="xMidYMid meet"/>
      <g fontFamily="var(--font-krub),sans-serif" fill="#192022">
        <text x="37" y="50" fontSize="26" transform="rotate(-5 37 50)">Affina founder</text>
        <text x="375" y="126" fontSize="19" transform="rotate(-6 375 126)">Logo</text>
        <text x="441" y="282" fontSize="20">Insurance</text>
        <text x="453" y="326" fontSize="20">Healthcare</text>
        <text x="446" y="370" fontSize="20">Finance</text>
      </g>
    </svg>
  </div>;
}

export function AudienceScene({ brand = true }: { brand?: boolean }) {
  return <div className={brand ? persona.board : persona.flow} aria-label="User persona illustration and notes">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={persona.portrait} src="/assets/affina/brand-rebuild/audience-family-cutout.png" alt="An older woman beside a mother and child, in grayscale with a white sticker outline" />
    <div className={persona.notes}>
      <div className={`${persona.note} ${persona.family}`}>
        <span className={persona.eyebrow}>
          <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true"><path d="M6 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM14 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6M1 22v-5q0-4 5-4 3 0 4 2M27 22v-5q0-4-5-4-3 0-4 2M9 26v-2q0-4 5-4t5 4v2"/></svg>
          Decisions
        </span>
        <p className={persona.text}>For themselves and their families</p>
      </div>
      <div className={`${persona.note} ${persona.focus}`}>
        <span className={persona.eyebrow}>
          <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2 25 7v8q-1 7-11 11Q4 22 3 15V7ZM14 20l-6-6q-3-5 1-6 3-1 5 3 2-4 5-3 4 1 1 6Z"/></svg>
          Focus
        </span>
        <ul className={persona.domains}><li>Insurance</li><li>Healthcare</li><li>Finance</li></ul>
        {brand && <div className={persona.swatch}><i aria-hidden="true"/><span>Vivid pink</span><span>#FF51FF</span></div>}
      </div>
    </div>
    {brand ? <svg className={persona.arrows} viewBox="0 0 700 420" fill="none" aria-hidden="true">
      <path d="M284 140Q295 75 361 87M350 77l13 10-15 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg> : <FounderVisionScene />}
  </div>;
}
