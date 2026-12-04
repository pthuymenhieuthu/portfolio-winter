import styles from "./zoan-lifecycle-chart.module.css";

const states = [
  "Submit from chat",
  "Draft",
  "Auditing",
  "Under review",
  "Ready to deploy",
  "Publishing",
  "Deployed",
];

export function ZoanLifecycleChart() {
  return <ol className={styles.chart} aria-label="Product lifecycle">
    {states.map((state, index) => <li className={styles.step} key={state}>
      <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
      <span className={styles.label}>{state}</span>
      {index < states.length - 1 && <svg className={styles.connector} viewBox="0 0 28 10" fill="none" aria-hidden="true">
        <path d="M0 5H26M22 1L26 5L22 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>}
    </li>)}
  </ol>;
}
