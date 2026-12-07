import { BookOpen, Compass, Gamepad2, Heart, Users } from "lucide-react";
import styles from "./zanzan-persona.module.css";

function PeopleIllustration({ family = false }: { family?: boolean }) {
  return (
    <svg viewBox="0 0 360 210" className={styles.illustration} aria-hidden="true" fill="none">
      <path d="M48 151C22 116 57 46 112 51c38-53 122-28 140 7 63-7 89 65 52 102-44 37-211 39-256-9Z" fill="#E3019B" opacity=".07" />
      <g stroke="#0E0E5C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <g transform={family ? "translate(8 0)" : "translate(0 0)"}>
          <path d="M75 182c0-41 13-71 49-71s53 29 54 71" fill="#FFFEE6" />
          <path d="m111 108-3 16 17 15 15-16-4-16" fill="#FFF9F1" />
          <path d="M96 64c0-28 49-40 59-7l-2 37c-5 25-43 30-54 0Z" fill="#FFF9F1" />
          <path d={family ? "M96 83c-19-32 9-59 36-53 29-1 38 33 21 48l-9-25c-15 15-33 12-42 12Z" : "M96 77c-18-31 6-53 28-48 22-10 47 14 31 43l-12-21c-11 14-25 13-40 13Z"} fill="#0E0E5C" />
          <path d="M110 82h3m22 0h3m-16 1-2 9h5m-13 6q12 10 23-1" />
          <path d="m92 145 5 37m58-38-5 38m-25-43v43" />
          {!family && <path d="m103 126 22 13 23-15m-34 38h12" stroke="#E3019B" />}
        </g>
        <g transform={family ? "translate(43 41) scale(.78)" : "translate(0 0)"}>
          <path d="M189 182c1-39 13-68 47-68s52 30 51 68" fill="#FFDDF4" />
          <path d="m224 109-3 16 15 12 14-13-3-15" fill="#FFF9F1" />
          <path d="M210 69c-3-37 54-36 54 0v25c-4 29-48 29-53 0Z" fill="#FFF9F1" />
          <path d={family ? "M210 80c-12-29 2-49 25-46 30-9 43 25 29 45l-10-22c-9 12-25 14-38 8Z" : "M208 101c-17-43-3-69 27-68 37-5 45 30 31 70l-5-35c-20 3-24-9-30-17-1 15-12 19-18 19l-1 31Z"} fill="#0E0E5C" />
          <path d="M222 83h3m22 0h3m-14 2-2 8h5m-14 7q11 9 22-2m-21 39-14 28m38-28 15 28" />
        </g>
        {family ? <>
          <path d="m146 152 32 7 31-7v34l-31 8-32-8Z" fill="white" />
          <path d="M178 159v35m-24-32 16 4m-16 3 16 4m16-7 15-4m-15 11 15-4" />
          <path d="m132 153 13 13m66 0 11-12" />
        </> : <>
          <path d="M112 182q20-37 62-28l62 28Z" fill="white" />
          <path d="m139 169 57 2m-41-13-6 22m25-24-2 24m21-19 3 19" />
          <ellipse cx="160" cy="166" rx="3" ry="2" fill="#E3019B" stroke="#E3019B" />
          <ellipse cx="182" cy="176" rx="3" ry="2" fill="#E3019B" stroke="#E3019B" />
          <path d="m105 143 39 10m105-11-38 17" />
        </>}
      </g>
    </svg>
  );
}

const journey = [
  { icon: Compass, text: "Discovery" },
  { icon: BookOpen, text: "Learn rules/history" },
  { icon: Gamepad2, text: "Try out via digital/interactive tools" },
  { icon: Users, text: "Share & play socially" },
  { icon: Heart, text: "Build connection to cultural identity." },
];

export function ZanZanPersona() {
  return <div className={styles.root}>
    <div className={styles.people}>
      <article>
        <PeopleIllustration />
        <h3>Primary</h3>
        <p>Gen Z (18–28), mainly students and young professionals, often experience folk games at school events, orientation weeks, or company team-building, where the games provide fun, bonding, and a link to tradition.</p>
      </article>
      <article>
        <PeopleIllustration family />
        <h3>Secondary</h3>
        <p>Educators &amp; parents, who seek educational resources and cultural preservation tools.</p>
      </article>
    </div>
    <div>
      <h3 className={styles.journeyTitle}>Journey</h3>
      <ol className={styles.journey}>
        {journey.map(({ icon: Icon, text }) => <li key={text}>
          <span className={styles.symbol}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
          <p>{text}</p>
        </li>)}
      </ol>
    </div>
  </div>;
}
