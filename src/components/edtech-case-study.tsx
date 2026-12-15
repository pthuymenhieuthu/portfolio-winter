"use client";
import { CaseStudyBubbleCard, CaseStudyBubbleLink } from "@/components/case-study-bubble-card";

import Image from "next/image";
import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { DATA } from "@/data/resume";
import { getNextProjects } from "@/lib/next-projects";
import { cn } from "@/lib/utils";
import { CaseStudySectionNavigation } from "@/components/case-study-section-navigation";
import { CaseStudyScrollHighlight } from "@/components/case-study-scroll-highlight";
import { CaseStudyStatementReveal } from "@/components/case-study-statement-reveal";
import { CaseStudyRevealSection } from "@/components/case-study-scroll-reveal";
import { ImageZoom } from "@/components/ui/kibo-ui/image-zoom";
import { ResponsiveMotionImage } from "@/components/responsive-motion-image";
import { ProjectCaseStudyHero } from "@/components/project-case-study-hero";
import { projectMeshPalettes } from "@/components/project-mesh-gradient";
import { EdTechLearningJourneys } from "@/components/edtech-learning-journeys";
import { EdTechScreenGallery, GoiStorePosters } from "@/components/edtech-screen-gallery";
import styles from "./edtech-case-study.module.css";

const PROJECT_HERO_DELAY = 0.36;

type CaseProject = {
  title: string;
  href?: string;
  dates: string;
  description: string;
  technologies: readonly string[];
  image?: string;
  video?: string;
};

const theme = {
  page: "#f7f7f8",
  accent: "#23c55e",
  dark: "#092014",
  hero:
    "radial-gradient(circle at 18% 18%, #12CD83 0%, transparent 30%), radial-gradient(circle at 82% 24%, #BCECDB 0%, transparent 30%), linear-gradient(135deg, #092014 0%, #12CD83 42%, #15D590 100%)",
};

const sections = [
  { id: "edtech-work", label: "Overview" },
  { id: "edtech-persona", label: "User persona" },
  { id: "edtech-flows", label: "User flow" },
  { id: "edtech-motion", label: "Motion showcase" },
  { id: "edtech-speak", label: "UI showcase" },
  { id: "edtech-graphics", label: "App Store graphics" },
  { id: "edtech-tools", label: "Tools" },
  { id: "edtech-next", label: "Next projects" },
  { id: "contact", label: "Get in touch" },
];

const assets = {
  hero: "/Phone_shocase_lxj9ih.gif",
  heroPoster: "/assets/edtech/splash-original-frame.png",
  leftRight: "/Copy_of_Phone_shocase_e6nh4i.gif",
  leftRightPoster: "/assets/edtech/left-right-original-frame.png",
  speakChinese: "/speak_chinese_z1dzwv.png",
  hsk: "/HSK_soiciu.png",
  androidBanner: "/assets/edtech/goi/banner.png",
  graphics1: "/Frame_2147225633_jn2vkl.png",
  graphics2: "/assets/edtech/goi/banner-pink.png",
};

const assetDimensions: Record<string, [number, number]> = {
  [assets.leftRightPoster]: [1920, 1080],
  [assets.leftRight]: [1920, 1080],
  [assets.speakChinese]: [4167, 2326],
  [assets.hsk]: [5501, 2686],
  [assets.androidBanner]: [3200, 1563],
  [assets.graphics1]: [5736, 3118],
  [assets.graphics2]: [3200, 1563],
};

const appLinks = [
  {
    label: "Speak Chinese",
    href: "https://apps.apple.com/app/id6468914724",
    emoji: "🇨🇳",
  },
  {
    label: "Goi",
    href: "https://apps.apple.com/app/id6753915719",
    emoji: "🇯🇵",
  },
];

const motionPoints = [
  "Built using Rive + After Effects",
  "Integrated data binding linked to learning states",
  "Concept: learners continuously level up as they practice",
  "Users can hold left/right to move the mascot interactively",
];

const graphicsPoints = [
  "App Store UI preview screenshots — highlight the main learning experience",
  "Feature banners — communicate key outcomes (speak, memorize faster, track progress)",
];

const nextProjects = getNextProjects(
  DATA.projects as readonly CaseProject[],
  "/blog/edtechapp"
);

function MascotMotion() {
  const container = useRef<HTMLDivElement>(null);
  const nearby = useInView(container, { margin: "300px 0px" });
  const reduceMotion = useReducedMotion();
  return (
    <div ref={container}>
      <CaseImage
        src={nearby && !reduceMotion ? assets.leftRight : assets.leftRightPoster}
        alt="Speak Chinese mascot moving left and right"
      />
    </div>
  );
}

function CaseImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [width, height] = assetDimensions[src] ?? [1440, 810];

  return (
    <CaseStudyBubbleCard staticFilm radiusRole="media" className="overflow-hidden">
      <ImageZoom>
        <ResponsiveMotionImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          preserveAnimation
          unoptimized
          className="h-auto w-full object-contain"
          sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 48px), (max-width: 1432px) calc(100vw - 112px), 1320px"
        />
      </ImageZoom>
    </CaseStudyBubbleCard>
  );
}

function EdTechStickyIndicator() {
  return (
    <CaseStudySectionNavigation heroId="edtech-overview" sections={sections} />
  );
}

function NextProjectCard({
  project,
  featured = false,
}: {
  project: CaseProject;
  featured?: boolean;
}) {
  return (
    <CaseStudyBubbleLink
      href={project.href || "#"}
      className={cn(
        "group block overflow-hidden transition duration-300 hover:-translate-y-1",
        featured && "md:grid md:grid-cols-[1.15fr_0.85fr] md:items-stretch"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-[#eafbe7]",
          featured ? "aspect-[16/9] md:aspect-auto md:min-h-[320px]" : "aspect-[16/9]"
        )}
      >
        {(project.video || project.image) && (
          <ResponsiveMotionImage
            src={project.video || project.image || ""}
            alt={project.title}
            width={1200}
            height={675}
            mobilePosterSrc={project.image || undefined}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            unoptimized
            sizes={featured ? "(max-width: 768px) 90vw, 560px" : "(max-width: 768px) 90vw, 440px"}
          />
        )}
      </div>
      <div className="flex flex-col justify-between gap-8 p-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#737373]">
            {featured ? "Next project" : project.dates}
          </p>
          <h3
            className={cn(
              "mt-3 font-[var(--font-heading)] font-normal leading-[1.2] tracking-normal",
              featured ? "text-3xl" : "text-2xl"
            )}
          >
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-6 text-[#737373]">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, featured ? 4 : 3).map((tag) => (
            <span className="rounded-full bg-[#eeeff1] px-3 py-1.5 text-xs text-[#08090a]" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </CaseStudyBubbleLink>
  );
}

export function EdTechCaseStudy() {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#f7f7f8] font-sans text-[#08090a]">
      <EdTechStickyIndicator />

      <ProjectCaseStudyHero
        summaryLines={["Building clearer, friendlier learning", "through mobile UI, motion, and", "App Store graphics."]}
        backgroundSrc={assets.hero}
        posterSrc={assets.heroPoster}
        summary={<>
          This showcase focuses on <CaseStudyScrollHighlight>
                clarity, motivation, and friendly interaction
              </CaseStudyScrollHighlight>{" "}
              for language learning apps that are publicly available
              on the App Store and used by global learners every day.
        </>}
        colors={projectMeshPalettes.edtech}
        delay={PROJECT_HERO_DELAY}
        id="edtech-overview"
        links={appLinks}
        outcome="Clearer, friendlier learning experiences for Chinese and Japanese learners"
        role="UI & Motion Designer"
        scope="Mobile UI, motion, App Store graphics"
        status="Live"
        title="Language Learning Apps — UI & Motion"
        titleLines={["Language Learning Apps", "UI & Motion"]}
      />

      <section className={cn(styles.content, "cs-stack relative z-10 pb-24 lg:pb-36")}>
        <CaseStudyRevealSection className="cs-section" id="edtech-work">


          <CaseStudyStatementReveal className="tracking-[-1px]" text="Clarity, motivation, and friendly interaction for language learning apps used by global learners every day." />

          <MascotMotion />

        </CaseStudyRevealSection>

        <EdTechLearningJourneys />

        <CaseStudyRevealSection className="cs-section" id="edtech-motion">
          <div className="cs-heading-group">
            <span className="project-section-marker">
              Motion Showcase
            </span>
            <h2 className="cs-h2">
              Motion isn&apos;t just for delight — it motivates progress and supports learning
            </h2>
            <p className="cs-body text-[#737373]">
              Splash &amp; Mascot Motion. The level-up concept helps learners feel
              that they <CaseStudyScrollHighlight>continuously level up as they practice</CaseStudyScrollHighlight>,
              improving engagement and time-on-task.
            </p>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-black" style={{ borderRadius: "var(--cs-media-radius, 16px)" }}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/OpQZOhNLEPk"
              title="Speak Chinese — Splash and Mascot Motion Showcase"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {motionPoints.map((item, index) => (
              <article className="border-t border-[#092014]/10 pt-6" key={item}>
                <p className="font-[var(--font-heading)] text-4xl font-bold leading-none text-[#08090a]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-5 text-base leading-[1.6] text-[#08090a]">{item}</p>
              </article>
            ))}
          </div>
        </CaseStudyRevealSection>

        <CaseStudyRevealSection className="cs-section" id="edtech-speak">
          <div className="cs-heading-group">
            <span className="project-section-marker">
              UI Showcase
            </span>
            <h2 className="cs-h2">
              <a href={appLinks[0].href} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#245d83] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Speak Chinese - Learn Mandarin</a>
            </h2>
          </div>

          <CaseImage src={assets.hsk} alt="Speak Chinese app banner" />
          <div className="cs-media-breakout"><EdTechScreenGallery /></div>
          <div className="cs-heading-group">
            <span className="project-section-marker">
              UI Showcase
            </span>
            <h2 className="cs-h2">
              <a href={appLinks[1].href} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#245d83] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Goi</a>
            </h2>
          </div>
          <div className="cs-media-breakout"><EdTechScreenGallery app="goi" /></div>
        </CaseStudyRevealSection>

        <CaseStudyRevealSection className="cs-section" id="edtech-graphics">
          <div className="cs-heading-group">
            <span className="project-section-marker">
              App Store Graphics
            </span>
            <h2 className="cs-h2">
              Promotional visuals designed to improve conversion and clarify product value
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {graphicsPoints.map((item) => (
              <article className="border-t border-[#092014]/10 pt-6" key={item}>
                <p className="text-base leading-[1.6] text-[#08090a]">{item}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,2.048fr)_minmax(0,1.83964fr)]">
              <CaseImage src={assets.hsk} alt="HSK app store graphics" />
              <CaseImage src={assets.graphics1} alt="App store promotional graphic" />
            </div>
            <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,1.38661fr)_minmax(0,2.04734fr)]" data-edtech-promo-banners>
              <GoiStorePosters />
              <CaseImage src={assets.graphics2} alt="App store promotional graphic" />
            </div>
          </div>
        </CaseStudyRevealSection>

        <CaseStudyRevealSection className="flex scroll-mt-24 flex-col gap-16 sm:gap-20" id="edtech-tools">
          <CaseStudyBubbleCard staticFilm tone="accent" className="p-6 text-[#526677] sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#245d83]">
              Tools
            </p>
            <h2 className="mt-5 font-[var(--font-heading)] text-[26px] font-normal leading-[1.2] tracking-normal sm:text-[30px]">
              Figma, Rive, and After Effects
            </h2>
          </CaseStudyBubbleCard>
        </CaseStudyRevealSection>

        <CaseStudyRevealSection className="flex scroll-mt-24 flex-col gap-8 sm:gap-10" id="edtech-next">
          <div className="flex flex-col gap-5">
            <span className="project-section-marker">
              Next projects
            </span>
            <h2 className="font-[var(--font-heading)] text-[26px] font-normal leading-[1.2] tracking-normal sm:text-[30px]">
              Keep exploring the work
            </h2>
          </div>

          {nextProjects[0] && <NextProjectCard project={nextProjects[0]} featured />}

          <div className="grid gap-6 md:grid-cols-2">
            {nextProjects.slice(1).map((project) => (
              <NextProjectCard project={project} key={project.href || project.title} />
            ))}
          </div>
        </CaseStudyRevealSection>
      </section>

    </main>
  );
}
