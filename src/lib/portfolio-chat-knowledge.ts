export const PORTFOLIO_CONTENT_VERSION = "affina-parts-v2";

export const portfolioProjects = {
  affina: {
    title: "Affina — Brand Rebuild [P1]",
    href: "/blog/affina",
    image: "/assets/project-thumbnails/affina-pink-meadow-en.webp",
    tag: "Brand identity · Design system",
    facts: "Thuy rebuilt Affina’s logo, brand guidelines and design system, developed a mascot concept, and worked with developers to apply the identity to the product. She agreed Figma and JSON naming conventions with developers and documented system changes. The audience was young and middle-aged women. She worked directly with the founder on the direction.",
  },
  affinaPartner: {
    title: "Affina — Product Design [P2]",
    href: "/blog/affina-product-design",
    image: "/assets/affina-partner-flow/partner-thumbnail.png",
    tag: "AI consultation · Insurance & healthcare",
    facts: "P2 covers three areas: AI-assisted insurance consultation, healthcare service discovery, and family insurance purchase across sales-assisted Affina Pro and self-service Web App. Thuy worked with Product, AI and IT to map the consultation flow, design screens and refine the UI in code. Her role covered the recommendation experience, not the ranking model. The current consultation prototype has three steps; do not confuse it with the four-question app screen exploration. App-wide feedback is collected after claim submission: 11,897 rated responses, 4.13/5 average, 9.6% rated 1–2, Oct 2024–27 Nov 2026. The separate 30-day earlier web funnel shows 1,567 users, 2,046 sessions, 3,078 page views, 29 leads and 1.42% lead conversion; 61.4% of sessions reaching recommendations continued to Buy Now. Neither dataset measures an uplift from the newer screens.",
  },
  zoan: {
    title: "Zoan AI — Designing Clearer AI Workflows",
    href: "/blog/zoan",
    image: "/assets/project-thumbnails/zoan.png",
    tag: "AI product · UI system",
    facts: "Thuy designed cross-platform interfaces for an early-stage AI content creation system. She built design-system foundations, task flows, high-fidelity screens, prototypes and motion details for web and mobile. The work focused on making complex AI workflows easier to understand.",
  },
  medhunt: {
    title: "MedHunt — Healthcare Recruitment OS",
    href: "/blog/medhunt",
    image: "/assets/project-thumbnails/medhunt-monitor-en.png",
    tag: "Recruitment · Developer handoff",
    facts: "Thuy mapped a healthcare recruitment workflow from customer request and candidate search through interviews, placement, warranty and fees. She worked in interactive HTML, clarified roles, statuses and edge cases, and iterated with BA, operations and engineering for developer handoff.",
  },
  kiosk: {
    title: "McDonald’s — Making Self-Ordering Easier",
    href: "/blog/mcdonalds-kiosk",
    image: "/assets/kiosk/thumbnail-mockup.png",
    tag: "UX process · Research exploration",
    facts: "An independent mini case study exploring how first-time and occasional kiosk users can find, choose and collect meals with more confidence. It is a design exploration, not a commissioned McDonald’s project.",
  },
  fourOranges: {
    title: "4Oranges — Turning QR Scans into Rewards",
    href: "/blog/4oranges",
    image: "/assets/project-thumbnails/4oranges.png",
    tag: "Mobile app · UI kit",
    facts: "Thuy designed the 4Oranges mobile rewards experience from login and the dashboard through QR code validation, reward confirmation and payout setup, supported by a reusable UI kit.",
  },
  trueProfit: {
    title: "TrueProfit — Rethinking Shopify Onboarding",
    href: "/blog/trueprofit",
    image: "/trueprofit-mobile-poster.jpg",
    tag: "E-commerce · Product design",
    facts: "At FireGroup, Thuy contributed to TrueProfit, a Shopify financial dashboard app, including landing-page improvements and onboarding illustrations. Her role was a product design internship, not ownership of the entire product.",
  },
  pizzy: {
    title: "Pizzy — Making Shared Spending Feel Effortless",
    href: "/blog/pizzy", image: "/pizzy-mobile-poster.jpg", tag: "Shared budgeting · Mobile interaction",
    facts: "Pizzy is a social shared-budget app concept exploring shared spending with friends through mobile UI, prototypes and motion.",
  },
  mingg: {
    title: "Mingg Challenge — Designing One Landing Page a Week",
    href: "/blog/chande", image: "/assets/project-thumbnails/ui-design-series.png", tag: "Landing pages · Web animation",
    facts: "A six-week UI design challenge creating one landing page per week from a brief. The Top Picks gallery links each selected design to its own prototype.",
  },
  edtech: {
    title: "Language Learning Apps — Enhancing Learning with UI & Motion",
    href: "/blog/edtechapp", image: "/speakchinese-mobile-poster.jpg", tag: "Education apps · UI & motion",
    facts: "Thuy worked on UI improvements, motion and App Store graphics for language-learning apps, including Trum Chinese.",
  },
  cake: {
    title: "CakeBank — Making Everyday Saving Automatic",
    href: "/blog/cake", image: "/Untitled_design_43_ymcl3e.webp", tag: "Digital banking · Savings concept",
    facts: "A Product Designer take-home assignment exploring round-up savings from everyday spending. It is not a claim of a shipped banking feature.",
  },
  graphics: {
    title: "Marketing Graphics — Designing Campaigns That Connect",
    href: "/blog/graphics", image: "/2abe5d31-c309-4796-853d-ec6a0e614eba_1_nx3gl7.png", tag: "Campaign graphics · App promotion",
    facts: "Thuy designed social and promotional visuals for TikTok Shop campaigns, plus product-highlight and seasonal banners for language-learning apps.",
  },
  zanzan: {
    title: "ZanZan — Bringing Folk Games Back to Play",
    href: "/blog/lollypop", image: "/Ty3w3dbemYK9iAryPI3diN07o_zzjlrc.webp", tag: "Folk games · Designathon",
    facts: "A Team 14 project at Lollypop Designathon 2024, centered on traditional folk games. Do not describe it as a shipped commercial product.",
  },
  dpox: {
    title: "DpoX — From first frame to finished film",
    href: "/experiments/dpox", image: "/experiments/dpox-generation-process.png", tag: "AI video · Collaborative experiment",
    facts: "Thuy generated first frames, used Kling 3.0 in Higgsfield to create video segments, and assembled clips for a DpoX film. A motion designer handled post-production.",
  },
} as const;

export type PortfolioProjectId = keyof typeof portfolioProjects;

export const portfolioContext = [
  "Affina is one body of work presented in two complementary case studies: affina is Brand Rebuild [P1] (logo, brand guidelines, mascot concept, design system and developer alignment); affinaPartner is Product Design [P2] (AI consultation, healthcare discovery and family purchase). For an Affina overview, explain both parts and return both project IDs in P1 then P2 order. Product flows, consultation and metrics belong to P2; identity and design-system work belong to P1. Never describe P2 as only a partner flow or link insurance flows solely to P1.",
  "Thuy Nguyen is a UI/UX and product designer based in Ho Chi Minh City, Vietnam, in the Asia/Ho_Chi_Minh time zone (UTC+7), with two years of design experience. She is currently available for UI Designer, UX Designer, UI/UX Designer and Product Designer roles, including remote full-time, part-time and contract work from Vietnam. Time-zone overlap for a particular role should be discussed rather than assumed. Her portfolio covers insurance, AI products, healthcare recruitment, mobile rewards, self-service kiosks and e-commerce. Her tools and skills include Figma, design systems, responsive UI, prototyping, motion and implementation-aware design. Contact: phuongthuy101222@gmail.com.",
  "Her process: understand the user task and business rules; map journeys, roles and edge cases; explore and prototype flows; build reusable UI; review feasibility and handoff with developers. Do not claim a measured improvement unless the case study explicitly provides evidence.",
  "Other portfolio work includes Pizzy, a social shared-budget app concept; the six-week Mingg landing-page UI challenge; UI and motion for language-learning apps; a CakeBank round-up savings take-home assignment; and marketing graphics for e-commerce campaigns. The DpoX AI experiment covers generating and assembling AI video footage, with post-production handled by a motion designer. These are distinct projects and roles; do not imply they were all shipped commercial products.",
  ...Object.entries(portfolioProjects).map(([id, project]) => `${id}: ${project.facts} Case study: ${project.href}`),
].join("\n");
