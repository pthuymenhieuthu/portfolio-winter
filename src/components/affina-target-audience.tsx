import { affinaCaseContext } from "@/data/affina-case-context";
import { AudienceScene } from "./affina-showcase-scenes";
import styles from "./affina-showcase.module.css";

export function AffinaTargetAudience({ part }: { part: "brand" | "product" }) {
  const titleId = `affina-${part}-audience-title`;
  return <section id={`affina-${part}-audience`} className={styles.row} aria-labelledby={titleId}>
    <div className={styles.copy}>
      <span className="project-section-marker">User persona</span>
      <h2 id={titleId}>Who we designed for</h2>
      <p>The redesign focused on young and middle-aged women making decisions about insurance, healthcare, and finances for themselves and their families.{part === "brand" && " I chose a vivid pink to give the refreshed identity a brighter, more energetic feel."}</p>
      <AudienceNumbers />
    </div>
    <AudienceScene brand={part === "brand"} />
  </section>;
}

function AudienceNumbers() {
  return <div>
    <dl className={styles.audienceNumbers}>
      <div><dt>Median buyer age</dt><dd>{affinaCaseContext.retail.medianBuyerAge}</dd></div>
      <div><dt>Insured under 18</dt><dd>{affinaCaseContext.retail.insuredUnder18Percent}%</dd></div>
    </dl>
    <small className={styles.source}>{affinaCaseContext.retail.source} · {affinaCaseContext.retail.asOf}</small>
  </div>;
}
