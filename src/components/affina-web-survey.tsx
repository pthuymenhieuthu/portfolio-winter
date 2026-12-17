"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, HeartPulse, ShieldCheck, Bed, Home, Car, Gavel, Bike } from "lucide-react";
import styles from "./affina-web-survey.module.css";

const products = ["Health", "Social insurance", "Health insurance", "Housing", "Automobiles - Civil Liability", "Product liability", "Motorbike"];
const icons = [HeartPulse, ShieldCheck, Bed, Home, Car, Gavel, Bike];
const budgets = ["Under 200,000 VND", "200,000 VND – 400,000 VND", "400,000 VND – 600,000 VND", "Over 600,000 VND"];
const benefits = ["Inpatient treatment", "Injuries due to accidents", "Death and permanent disability due to illness"];
const questions = [
  "Which insurance product are you interested in?",
  "Who is insurance for?",
  "What is your projected monthly budget?",
  "Looking for the right product...",
  "Recommended for you",
  "Compare the products",
];

type Artwork = { src: string; title: string; width: number; height: number };

// Show only the results panel inside the original 600 × 285 desktop composition.
function Panel({ screen, top, bottom }: { screen: Artwork; top: number; bottom: number }) {
  return <div className={styles.panel} style={{ aspectRatio: `306 / ${bottom - top}` }}>
    <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height}
      unoptimized style={{ top: `-${top / (bottom - top) * 100}%` }} />
  </div>;
}

export function AffinaWebSurvey({ screens }: { screens: readonly Artwork[] }) {
  const [step, setStep] = useState(0);
  const [product, setProduct] = useState("");
  const [gender, setGender] = useState("Male");
  const [birth, setBirth] = useState("2000-11-11");
  const [budget, setBudget] = useState(budgets[3]);
  const [selected, setSelected] = useState(benefits);
  const [insurer, setInsurer] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    if (step !== 3) return;
    const timer = window.setTimeout(() => setStep(4), 1200);
    return () => window.clearTimeout(timer);
  }, [step]);

  function options(items: string[], value: string, select: (choice: string) => void) {
    return <div className={styles.options}>
      {items.map((item, i) => {
        const Icon = items === products ? icons[i] : null;
        const disabled = items === products && i > 2;
        return <label key={item}>
          {Icon && <Icon size={22} aria-hidden />}
          {item}
          {disabled && <small>Coming soon</small>}
          <input type="radio" name="choice" value={item} disabled={disabled}
            checked={value === item} onChange={() => select(item)} />
        </label>;
      })}
    </div>;
  }

  return <form className={styles.survey} onSubmit={event => {
    event.preventDefault();
    if (step === 5) {
      setProduct("");
      setGender("Male");
      setBirth("2000-11-11");
      setBudget(budgets[3]);
      setSelected(benefits);
      setInsurer("");
      setStep(0);
    } else if (step !== 3 && product) setStep(step + 1);
  }}>
    <div key={step} className={styles.scroll}>
      <div className={styles.body}>
        {step < 3 && <div className={styles.progress}>
          <div><span style={{ width: (step + 1) / 3 * 100 + "%" }} /></div>
          Step {step + 1}/3
        </div>}
        <h2 ref={heading} tabIndex={-1}>{questions[step]}</h2>
        {step === 0 && <>
          <p>Choose the type of insurance that interests you most.</p>
          {options(products, product, setProduct)}
        </>}
        {step === 1 && <>
          <p>Fill in the basic information of the person being protected.</p>
          <h3>Gender</h3>
          {options(["Male", "Female"], gender, setGender)}
          <label className={styles.field}>Date of birth
            <input type="date" required value={birth} onChange={event => setBirth(event.target.value)} />
          </label>
        </>}
        {step === 2 && <>
          <p>Choose the budget that suits you.</p>
          {options(budgets, budget, setBudget)}
          <h3>Which main benefit would you like to prioritize? (Optional)</h3>
          <div className={styles.options}>
            {benefits.map(item =>
              <label key={item}>{item}<input type="checkbox" checked={selected.includes(item)}
                onChange={event => setSelected(event.target.checked ? [...selected, item] : selected.filter(value => value !== item))} /></label>)}
          </div>
          <label className={styles.field}>Choose an insurance company
            <select value={insurer} onChange={event => setInsurer(event.target.value)}>
              <option value="">Choose an insurance company</option>
              {["AIA","MIC","VBI","Bảo Minh","Bảo Việt"].map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
        </>}
        {step >= 4 && <p>Sample data</p>}
        {step >= 4 && <div className={styles.results}>
          {step === 4 ? <Panel screen={screens[5]} top={100} bottom={186} /> : <>
            <Panel screen={screens[6]} top={30} bottom={242} />
            <Panel screen={screens[7]} top={0} bottom={248} />
          </>}
        </div>}
      </div>
    </div>
    {step !== 3 && <div className={styles.actions}>
      {step > 0 && <button type="button" aria-label="Back" onClick={() => setStep(step === 4 ? 2 : step - 1)}><ArrowLeft size={20} /></button>}
      <button type="submit" disabled={!product}>
        {step === 5 ? "Restart" : step === 4 ? "Compare products" : step === 0 ? "Continue" : "Save and Continue"}
        <ArrowRight size={20} />
      </button>
    </div>}
  </form>;
}
