"use client";

import { useId, useRef, useState } from "react";
import { ArrowDown, ArrowRight, BookOpen, Check, Layers, MessageCircle, RotateCcw, Target } from "lucide-react";
import { CaseStudyRevealSection } from "@/components/case-study-scroll-reveal";
import styles from "./edtech-learning-journeys.module.css";

const profiles = [
  { title: "Build the basics", icon: BookOpen, goal: "Pronunciation, vocabulary & grammar", tools: "Course path · Lessons · Guidebook" },
  { title: "Prepare for HSK", icon: Target, goal: "Vocabulary review & exam practice", tools: "Flashcards · Listening · Reading · Writing" },
  { title: "Practise conversation", icon: MessageCircle, goal: "Speaking practice with AI", tools: "Course path · Free talk · AI feedback" },
];

const flows = [
  { id: "lessons", label: "Lessons", icon: BookOpen, steps: ["Home", "Course path", "Vocabulary & grammar", "Practice", "Lesson complete"], details: ["Continue learning", "Choose a lesson", "Review lesson content", "Answer exercises", "Vocabulary, grammar & streak"] },
  { id: "flashcards", label: "Flashcards", icon: Layers, steps: ["Choose a deck", "Set up review", "Flip the card"], details: ["Your vocabulary / HSK / BOYA", "Word type & number of words", "Character → meaning & example"] },
  { id: "hsk", label: "HSK practice", icon: Target, steps: ["HSK", "Choose a level", "Select a test", "Answer questions", "Review results"], details: ["Practice or mock test", "HSK level", "Test structure & duration", "Listening, reading & writing", "Score & detailed results"] },
  { id: "speaking", label: "AI speaking", icon: MessageCircle, steps: ["AI Tutor", "Choose a topic", "Voice chat / live call", "Finish practice", "AI feedback"], details: ["Course path or free talk", "Topic & practice goals", "Speak, use hints & follow goals", "Completed goals", "Vocabulary, grammar & improvements"] },
];

function LearnerSketch() {
  return (
    <svg viewBox="0 0 260 230" fill="none" className={styles.illustration} aria-hidden="true">
      <path d="M32 183c29-7 61-9 97-8 39 1 71 4 100 10" stroke="#b6d8c7" strokeWidth="2" />
      <path d="M75 104c-5-27 1-57 28-65 23-7 46 6 48 35l-3 32" fill="#153c2e" />
      <path d="M87 79c0-13 6-25 17-29 3 13 16 20 34 23v24c0 19-10 31-25 31S87 114 87 98V79Z" fill="#f7f7f8" stroke="#244b3b" strokeWidth="1.8" />
      <path d="m99 90 7-1m17 0 7 1m-18 5-2 11 6 1m-13 5c7 7 14 7 20 0m-23 14-7 12m33-12 7 12" stroke="#244b3b" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M96 132c-23 3-35 20-42 51m75-51c23 5 38 22 45 52" stroke="#244b3b" strokeWidth="2" strokeLinecap="round" />
      <path d="m72 151 43 9 43-9-2 46-41 8-41-8-2-46Z" fill="#dcf2e4" stroke="#244b3b" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M115 160v45m-34-43 22 5m-22 4 22 5m24-9 22-5m-22 14 22-5" stroke="#244b3b" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m56 177 24 7m94-6-24 6" stroke="#244b3b" strokeWidth="8" strokeLinecap="round" />
      <rect x="168" y="45" width="57" height="46" rx="13" fill="#fff0b8" transform="rotate(8 168 45)" />
      <text x="179" y="77" fill="#244b3b" fontSize="23" fontFamily="sans-serif">你好</text>
      <path d="m176 94-9 12 21-7" fill="#fff0b8" />
      <path d="m47 66-13-7m16 21-19 1m119-54 7-12" stroke="#76aa8e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Connector() {
  return <span className={styles.connector} aria-hidden="true"><ArrowRight className={styles.horizontalArrow} /><ArrowDown className={styles.verticalArrow} /></span>;
}

export function EdTechLearningJourneys() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const flow = flows[selected];

  return (
    <>
      <CaseStudyRevealSection className="flex scroll-mt-24 flex-col gap-12 sm:gap-16" id="edtech-persona">
        <div className={styles.heading}>
          <span className="project-section-marker">User persona</span>
          <h2>Chinese learners &amp; their learning goals</h2>
        </div>
        <div className={styles.personaBoard}>
          <div className={styles.sketch}><LearnerSketch /><span>Learning profiles</span></div>
          <div className={styles.notes}>
            {profiles.map(({ title, icon: Icon, goal, tools }) => (
              <article className={styles.note} key={title}>
                <Icon aria-hidden="true" size={25} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{goal}</p>
                <small>{tools}</small>
              </article>
            ))}
          </div>
        </div>
      </CaseStudyRevealSection>

      <CaseStudyRevealSection className="flex scroll-mt-24 flex-col gap-12 sm:gap-16" id="edtech-flows">
        <div className={styles.heading}>
          <span className="project-section-marker">User flow</span>
          <h2>From learning to practice and review</h2>
        </div>
        <div className={styles.flowBoard}>
          <div className={styles.tabs} role="tablist" aria-label="Learning journeys">
            {flows.map(({ label, icon: Icon }, index) => (
              <button key={label} ref={el => { tabRefs.current[index] = el; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={event => {
                let next = index;
                if (event.key === "ArrowRight") next = (index + 1) % flows.length;
                else if (event.key === "ArrowLeft") next = (index + flows.length - 1) % flows.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = flows.length - 1;
                else return;
                event.preventDefault(); setSelected(next); tabRefs.current[next]?.focus();
              }}><Icon size={17} aria-hidden="true" />{label}</button>
            ))}
          </div>
          <div className={styles.panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} tabIndex={0}>
            <ol className={`${styles.steps} ${flow.id === "flashcards" ? styles.threeSteps : ""}`}>
              {flow.steps.map((step, index) => (
                <li key={`${flow.id}-${step}`} className={styles.step}>
                  <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step}</h3>
                  <p>{flow.details[index]}</p>
                  {index < flow.steps.length - 1 && <Connector />}
                </li>
              ))}
            </ol>
            {flow.id === "flashcards" && (
              <div className={styles.recall}>
                <div className={styles.bridge} aria-hidden="true" />
                <ArrowDown className={styles.recallArrow} size={18} aria-hidden="true" />
                <div className={styles.decision}>
                  <svg viewBox="0 0 144 100" aria-hidden="true"><path d="M72 1 143 50 72 99 1 50Z" /></svg>
                  <span>Remember<br />the word?</span>
                </div>
                <div className={styles.branches}>
                  <div><span className={styles.branchLabel}>Not yet</span><div className={styles.branchNode}><p><RotateCcw size={17} aria-hidden="true" />Learn later</p><small>Continue reviewing</small></div></div>
                  <div><span className={styles.branchLabel}>Yes</span><div className={styles.branchNode}><p><Check size={17} aria-hidden="true" />Learned</p><small>Continue to the next card</small></div></div>
                </div>
                <div className={styles.merge} aria-hidden="true"><ArrowDown size={18} /></div>
                <div className={styles.summary}>Review complete<span>Learned &amp; still-learning words</span></div>
              </div>
            )}
          </div>
        </div>
      </CaseStudyRevealSection>
    </>
  );
}
