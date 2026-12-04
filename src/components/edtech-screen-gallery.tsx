import Image from "next/image";
import { ImageZoom } from "@/components/ui/kibo-ui/image-zoom";
import { CaseStudyBubbleCard } from "@/components/case-study-bubble-card";
import styles from "./edtech-screen-gallery.module.css";

const chineseScreens = [
  { file: "flashcard-front", label: "Flashcard", alt: "Chinese flashcard front with Learn later and Learned actions" },
  { file: "flashcard-back", label: "Meaning & examples", alt: "Chinese flashcard back with meaning, pinyin, audio and examples" },
  { file: "ai-speaking", label: "AI speaking", alt: "Speak Chinese live conversation with Xiao Mei" },
  { file: "hsk-test", label: "HSK test", alt: "HSK test structure with listening, reading and writing sections" },
  { file: "hsk-complete", label: "HSK completion", alt: "HSK completion screen calculating listening, reading and writing scores" },
  { file: "lesson-complete", label: "Lesson complete", alt: "Lesson completion with streak, vocabulary and grammar summary" },
];

const goiScreens = [
  { file: "learn", label: "Vocabulary", alt: "Goi vocabulary learning screen" },
  { file: "meaning", label: "Word details", alt: "Goi word meaning, examples and audio" },
  { file: "dictionary", label: "Dictionary", alt: "Goi dictionary and word breakdown" },
  { file: "review", label: "Review", alt: "Goi vocabulary review exercise" },
  { file: "ai-quiz", label: "AI quiz", alt: "Goi AI vocabulary quiz" },
  { file: "ai-speaking", label: "AI speaking", alt: "Goi speaking practice with AI" },
];

export function EdTechScreenGallery({ app = "chinese" }: { app?: "chinese" | "goi" }) {
  const screens = app === "goi" ? goiScreens : chineseScreens;
  const folder = app === "goi" ? "goi" : "screens";
  function phone(index: number) {
    const screen = screens[index];
    return (
      <figure key={screen.file} className={styles.screen}>
        <ImageZoom>
          <div className={styles.device}>
            <Image src={`/assets/edtech/${folder}/${screen.file}.png`} width={750} height={1624} alt={screen.alt} unoptimized className={styles.image} sizes="(max-width: 640px) calc((100vw - 64px) / 2), 280px" />
          </div>
        </ImageZoom>
        <figcaption>{screen.label}</figcaption>
      </figure>
    );
  }
  if (app === "goi") {
    return (
      <div id="edtech-goi" className={styles.goiContainer} role="region" aria-label="Goi UI screens">
        <div className={styles.goiLayout}>
        <div className={styles.goiStart}>{phone(0)}</div>
        <div className={styles.goiIntro}><span>01</span><h3>Vocabulary</h3><p>Word details · Dictionary</p></div>
        <div className={styles.goiPair}>{phone(1)}{phone(2)}</div>
        <div className={styles.goiSingle}>{phone(3)}</div>
        <div className={styles.goiPair}>{phone(4)}{phone(5)}</div>
        </div>
      </div>
    );
  }
  const groups = [{ title: "Flashcards", indexes: [0, 1] }, { title: "HSK practice", indexes: [3, 4] }, { title: "Practice", indexes: [2, 5] }];
  return (
    <div className={styles.gallery} role="region" aria-label="Speak Chinese UI screens">
      {groups.map((group, groupIndex) => (
        <div key={group.title} className={styles.journey}>
          <div className={styles.groupHeading}>
            <span>{String(groupIndex + 1).padStart(2, "0")}</span>
            <h3>{group.title}</h3>
          </div>
          <div className={styles.pair}>
            {group.indexes.map(phone)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function GoiShowcaseBanner() {
  return (
    <div className={styles.banner}>
      <Image src="/assets/edtech/goi/banner.png" width={3200} height={1563} alt="Goi illustrated vocabulary and phone mockups" unoptimized className={styles.bannerImage} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 48px), (max-width: 1432px) calc(100vw - 112px), 1320px" />
      <div className={styles.bannerCopy}><p>Goi</p><span>Japanese Vocabulary Kanji</span></div>
    </div>
  );
}

export function GoiStorePosters() {
  return (
    <CaseStudyBubbleCard staticFilm className="overflow-hidden">
      <div className={styles.storePosters} aria-label="Goi App Store posters">
        {["visual", "vocabulary", "art"].map((name) => (
          <ImageZoom key={name}>
            <Image src={`/assets/edtech/goi/posters/${name}.png`} alt={`Goi ${name} App Store poster`} width={1284} height={2778} unoptimized className="block h-auto w-full" sizes="(max-width: 640px) 30vw, 180px" />
          </ImageZoom>
        ))}
      </div>
    </CaseStudyBubbleCard>
  );
}
