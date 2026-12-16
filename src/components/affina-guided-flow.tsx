"use client";

import { ArrowDown, ArrowLeft, ArrowUp, Check, ChevronDown, ChevronRight, RotateCcw, ShieldPlus } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { HealthTabArtwork } from "./affina-healthcare-showcase";
import styles from "./affina-guided-flow.module.css";

type Screen = { src: string; title: string; width: number; height: number; sampleData?: boolean; details?: Screen };
type Target = [x: number, y: number, width: number, height: number];

// Hit areas use the original export's pixels, measured from the top left.
const targets: Record<string, Target> = {
  "00-intro.webp": [56, 2990, 1420, 202],
  "01-insurance-type.webp": [56, 2990, 1420, 202],
  "02-insured-person.webp": [56, 2990, 1420, 202],
  "03-monthly-budget.webp": [56, 2990, 1420, 202],
  "04-preferred-insurer.webp": [56, 2700, 1420, 202],
  "06-recommendations.webp": [56, 2990, 1420, 202],
  "home-affina-points.svg": [220, 3876, 206, 148],
  "health-tab.png": [10, 3966, 144, 92],
  "mobile-08-payment.png": [36, 1072, 318, 40],
  "mobile-03-family.png": [48, 2635, 1074, 178],
  "mobile-04-provider.png": [48, 482, 318, 52],
  "mobile-06-buyer.png": [81, 4188, 1080, 172],
  "family-mobile-original.png": [45, 2612, 1080, 174],
  "web-01-list.png": [1138, 225, 80, 80],
  "web-02-filter.png": [1964, 1468, 248, 86],
  "web-03-detail.png": [870, 244, 338, 48],
  "web-04-buyer.png": [292, 1298, 696, 50],
  "web-05-insured.png": [292, 1396, 696, 50],
  "family-web-original.png": [870, 244, 338, 48],
};

// Crop the baked-in navigation out of the scrollable area and pin it once.
const footers: Record<string, number> = {
  "00-intro.webp": 380,
  "01-insurance-type.webp": 380,
  "02-insured-person.webp": 380,
  "03-monthly-budget.webp": 380,
  "04-preferred-insurer.webp": 668,
  "06-recommendations.webp": 380,
  "07-comparison.webp": 380,
  "home-affina-points.svg": 232,
  "health-tab.png": 132,
  "mobile-01-home.png": 160,
  "mobile-03-family.png": 340,
  "mobile-05-benefits.png": 195,
  "mobile-06-buyer.png": 450,
  "family-mobile-original.png": 335,
  "mobile-08-payment.png": 170,
};

const insuredPeople = ["Nguyễn Trường Long", "Lê Bảo Ngọc", "Nguyễn Văn An", "Hoàng Thị Thu", "Lê Văn Hùng"];

function PolicyholderPicker() {
  const [selected, setSelected] = useState(insuredPeople[0]);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!open || !picker.current) return;
    const frame = picker.current.parentElement!;
    const footer = picker.current.nextElementSibling!;
    const overlap = picker.current.getBoundingClientRect().bottom - footer.getBoundingClientRect().top;
    if (overlap > 0) frame.scrollTop += overlap;
  }, [open]);
  return <div ref={picker} className={styles.picker}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => {
      if (open && event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
    <button type="button" ref={trigger} aria-expanded={open} onClick={() => setOpen(!open)}>
      <small>Select insured person from the list above</small>
      {selected}<ChevronDown aria-hidden="true" />
    </button>
    {open && <div className={styles.options}>
      {insuredPeople.map(name => <button type="button" key={name} aria-pressed={selected === name}
        onClick={() => { setSelected(name); setOpen(false); trigger.current?.focus({ preventScroll: true }); }}>
        {name}{selected === name && <Check aria-hidden="true" />}
      </button>)}
    </div>}
  </div>;
}

// Positions in the 414 × 1696 Create Contract export.
const sampleFields = [
  [645, "Phone", "+84 90 000 0000"],
  [813, "Province/City", "Hồ Chí Minh"],
  [893, "Ward/Commune", "Bến Thành"],
  [973, "Street/Village", "Lê Lợi"],
  [1053, "House number", "12"],
  [1285, "ID number", "•••• •••• 9012"],
] as const;

export function ScreenArtwork({ screen, onTap, onBack, label, filled, onFill }: {
  screen: Screen; onTap?: () => void; onBack?: () => void; label?: string;
  filled?: boolean; onFill?: () => void;
}) {
  const { src, width, height, title } = screen;
  const file = src.split("/").pop()!;
  const footer = footers[file] ?? 0;
  const buyer = file === "mobile-06-buyer.png";
  const contract = file === "mobile-05-benefits.png" && onTap;
  const dashboard = file === "mobile-01-home.png";
  const product = file === "mobile-02-product.png";
  const hasHeader = onBack && (product || /^mobile-0[3-8]-/.test(file) || file === "family-mobile-original.png");
  const headerHeight = product ? "25%" : "31%";
  // Stop before the flattened menu and the clipped product cards, respectively.
  const body = buyer ? 2700 : dashboard ? 1665 : height - footer;
  const target = targets[file];
  function hotspot(offset: number, size: number, area = target) {
    if (!area || !onTap) return null;
    const [x, y, w, h] = area;
    if (y < offset || y >= offset + size) return null;
    return <button type="button" className={styles.target} aria-label={label} onClick={onTap}
      style={{ left: (x + w/2)/width*100+"%", top: (y + h/2 - offset)/size*100+"%",
        width: w/width*100+"%", height: h/size*100+"%" }} />;
  }
  return <>
    {hasHeader && <div className={styles.header} style={{ paddingTop: headerHeight, marginBottom: "-" + headerHeight }}>
      <Image src={src} alt="" width={width} height={height} unoptimized loading="eager" />
      <button type="button" className={product ? styles.closePlan : styles.back}
        aria-label={product ? "Close plan" : "Go back"} onClick={onBack} />
    </div>}
    <div className={styles.crop} style={{ aspectRatio: width+"/"+body }}>
      {file === "health-tab.png" ? <HealthTabArtwork /> :
        <Image src={src} alt={title} width={width} height={height} unoptimized loading={onTap ? "eager" : "lazy"} />}
      {hotspot(0, body)}
      {contract && (filled ? (
        <div className={styles.fields}>
          {sampleFields.map(([y, name, value]) => (
            <div key={name} style={{ top: y/body*100+"%", height: 72/body*100+"%" }}>
              <small>{name}</small>{value}
              {y >= 813 && y <= 893 && <ChevronDown aria-hidden="true" />}
            </div>
          ))}
        </div>
      ) : (
        <button type="button" className={`${styles.target} ${styles.fill}`} aria-label="Fill in sample data"
          style={{ top: 849/body*100+"%", height: 72/body*100+"%" }} onClick={onFill}>
          <span aria-hidden="true" />
        </button>
      ))}
      {screen.details && hotspot(0, body, [36, 1832, 318, 40])}
    </div>
    {buyer && <PolicyholderPicker />}
    {dashboard && <div className={styles.catalogue}>
      <div className={styles.plan}>
        <ShieldPlus aria-hidden="true" />
        <div><small>PTI</small>Affina Care B1</div>
        <ChevronRight aria-hidden="true" />
        {onTap && <button type="button" className={styles.target} aria-label="Affina Care B1" onClick={onTap} />}
      </div>
    </div>}
    {footer > 0 && <div className={styles.footer} style={{ aspectRatio: width+"/"+footer }}>
      <Image src={src} alt="" width={width} height={height} unoptimized loading={onTap ? "eager" : "lazy"} />
      {file === "mobile-08-payment.png" && (
        <label className={styles.terms}>
          <input type="checkbox" />
          <span>I have read and understood the terms and insurance policy</span>
        </label>
      )}
      {hotspot(height - footer, footer)}
      {contract && <button type="button" disabled={!filled} onClick={onTap}
        className={`${styles.continueButton} ${filled ? styles.target : ""}`}>Continue</button>}
    </div>}
  </>;
}

export function GuidedFlow({ screens, web = false }: { screens: readonly Screen[]; web?: boolean }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const guidedTarget = useRef<HTMLButtonElement | null>(null);
  const positions = useRef<number[]>([]);
  const restore = useRef(0);
  const [showDetails, setShowDetails] = useState(false);
  const [filled, setFilled] = useState(false);
  const screen = (showDetails && screens[index].details) || screens[index];
  const next = (index + 1) % screens.length;
  const matching = screen.src.endsWith("/05-matching.webp");
  const previous = screens[index-1]?.src.endsWith("/05-matching.webp") ? index-2 : index-1;

  function advance() {
    positions.current[index] = viewport.current?.scrollTop ?? 0;
    if (screen.details) {
      setShowDetails(true);
      return;
    }
    setIndex(next);
  }

  function goBack() {
    if (showDetails) {
      restore.current = positions.current[index] ?? 0;
      setShowDetails(false);
      return;
    }
    restore.current = positions.current[previous] ?? 0;
    setIndex(previous);
  }

  useEffect(() => {
    if (!matching) return;
    const timer = window.setTimeout(() => setIndex(next), 1400);
    return () => window.clearTimeout(timer);
  }, [matching, next]);

  useLayoutEffect(() => {
    const frame = viewport.current!;
    frame.scrollTop = restore.current;
    restore.current = 0;
    frame.focus({ preventScroll: true });
  }, [index, showDetails]);

  useLayoutEffect(() => {
    const frame = viewport.current!;
    const buttons = Array.from(frame.querySelectorAll<HTMLButtonElement>("." + styles.target));
    const footer = frame.querySelector<HTMLElement>("." + styles.footer);
    const header = frame.querySelector<HTMLElement>("." + styles.header);
    const measure = () => {
      const bounds = frame.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      const distance = (button: HTMLButtonElement) => {
        const rect = button.getBoundingClientRect();
        return Math.abs(rect.top + rect.height / 2 - center);
      };
      const target = buttons.length ? buttons.reduce((a, b) => distance(a) <= distance(b) ? a : b) : null;
      guidedTarget.current = target;
      const rect = target?.getBoundingClientRect();
      const inset = footer && !footer.contains(target) ? footer.offsetHeight : 0;
      frame.parentElement?.style.setProperty("--footer", inset + "px");
      const top = header?.offsetHeight ?? 0;
      frame.parentElement?.style.setProperty("--header", top + "px");
      setDirection(!rect ? 0 : rect.top < bounds.top + top - 1 ? -1 : rect.bottom > bounds.bottom - inset + 1 ? 1 : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    frame.addEventListener("scroll", measure);
    return () => { observer.disconnect(); frame.removeEventListener("scroll", measure); };
  }, [index, showDetails, filled]);

  function reveal() {
    const frame = viewport.current!;
    const target = guidedTarget.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    frame.scrollBy({ top: rect.top + rect.height/2 - frame.getBoundingClientRect().top - frame.clientHeight/2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    target.focus({ preventScroll: true });
  }

  return <div className={web ? styles.web : styles.phone} onKeyDown={event => {
    if (showDetails && event.key === "Escape") {
      event.preventDefault();
      goBack();
    }
  }}>
    <div className={styles.stage}>
      <div className={styles.frame} ref={viewport} tabIndex={0} role="region" aria-label={screen.title}
        data-lenis-prevent onClick={event => { if (!(event.target as Element).closest("button, label")) reveal(); }}>
        <ScreenArtwork key={screen.src} screen={screen} onTap={advance} onBack={index ? goBack : undefined}
          filled={filled} onFill={() => setFilled(true)}
          label={screen.details ? "View details" : screens[next].title} />
      </div>
      {direction !== 0 && <button type="button" className={styles.guide} style={direction > 0 ? { bottom: "calc(var(--footer, 0px) + 14px)" } : { top: "calc(var(--header, 0px) + 14px)" }}
        onClick={reveal} aria-label="Show tap target">{direction > 0 ? <ArrowDown /> : <ArrowUp />}</button>}
    </div>
    <div className={styles.controls}>
      <button type="button" disabled={!index} aria-label="Back" onClick={goBack}><ArrowLeft /></button>
      <span aria-live="polite">{index+1} / {screens.length}{(screen.sampleData || (filled && screen.src.endsWith("/mobile-05-benefits.png"))) && " · Sample data"}</span>
      <button type="button" disabled={!index} aria-label="Restart" onClick={() => { setFilled(false); setShowDetails(false); setIndex(0); }}><RotateCcw /></button>
    </div>
  </div>;
}
