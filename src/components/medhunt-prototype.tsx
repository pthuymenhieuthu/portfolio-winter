"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./medhunt-prototype.module.css";
import { PrototypePreview } from "./prototype-preview";
import { AffinaPrototypeModal } from "./affina-prototype-modal";

export function MedhuntPrototype() {
  const container = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const pointer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [open, setOpen] = useState(false);

  const pointerEnabled = scale > 0 && !open;

  useEffect(() => {
    const area = section.current;
    const cursor = pointer.current;
    if (!pointerEnabled || !area || !cursor) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lastPosition: { x: number; y: number } | null = null;
    const hide = () => {
      delete area.dataset.customCursor;
      delete cursor.dataset.visible;
      delete cursor.dataset.pressed;
    };
    const update = (target: EventTarget | null) => {
      if (!lastPosition || !finePointer.matches || !(target instanceof Node) || !area.contains(target)) {
        hide();
        return;
      }
      const { x, y } = lastPosition;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursor.dataset.visible = "true";
      cursor.dataset.flip = String(x > window.innerWidth - 90);
      area.dataset.customCursor = "true";
    };
    const move = (event: PointerEvent) => {
      lastPosition = event.pointerType === "touch" ? null : { x: event.clientX, y: event.clientY };
      update(event.target);
    };
    const scroll = () => {
      if (lastPosition) update(document.elementFromPoint(lastPosition.x, lastPosition.y));
    };
    const press = () => { cursor.dataset.pressed = "true"; };
    const release = () => { delete cursor.dataset.pressed; };
    const reset = () => { lastPosition = null; hide(); };

    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("pointermove", move, { signal });
    area.addEventListener("pointerleave", hide, { signal });
    area.addEventListener("pointerdown", press, { signal });
    window.addEventListener("pointerup", release, { signal });
    window.addEventListener("blur", reset, { signal });
    document.addEventListener("visibilitychange", reset, { signal });
    window.addEventListener("scroll", scroll, { capture: true, signal });
    window.addEventListener("resize", scroll, { signal });
    finePointer.addEventListener("change", reset, { signal });
    return () => { controller.abort(); hide(); };
  }, [pointerEnabled]);

  useLayoutEffect(() => {
    const element = container.current;
    if (!element) return;
    const sync = () => setScale(element.getBoundingClientRect().width / 640);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section ref={section} id="medhunt-prototype" className={styles.section} aria-labelledby="medhunt-prototype-title">
    <span className="project-section-marker">04 · Prototype</span>
    <h2 id="medhunt-prototype-title" className={styles.title}>Prototype playground</h2>
    <div ref={container} className={styles.container}>
      <div className={styles.computer} style={{ transform: `scale(${scale})` }}>
        <div ref={preview} className={styles.frame}>
          <PrototypePreview className={styles.screen} onOpen={()=>setOpen(true)}>
            <iframe src="/assets/medhunt/prototype/Main.dc.html" title="MedHunt interactive prototype"
              loading="lazy" tabIndex={-1} aria-hidden="true" className={`${styles.prototype} ${styles.previewFrame}`} />
          </PrototypePreview>
        </div>
        <div className={styles.stand} aria-hidden="true" />
        <div className={styles.foot} aria-hidden="true" />
      </div>
    </div>
    {/* Keep client coordinates independent of transformed preview ancestors. */}
    {pointerEnabled && createPortal(<div ref={pointer} className={styles.pointer} aria-hidden="true">
      <div className={styles.pointerBody}>
        <svg className={styles.pointerArrow} viewBox="0 0 24 24" width="28" height="28">
          <path className={styles.pointerEdge} d="M4.2 3.3 20.1 9.6 13.3 12.3 10.6 19.2Z" />
          <path className={styles.pointerFill} d="M4.2 3.3 20.1 9.6 13.3 12.3 10.6 19.2Z" />
        </svg>
        <span className={styles.pointerLabel}>You</span>
      </div>
    </div>, document.body)}
    <AffinaPrototypeModal open={open} title="MedHunt" previewRef={preview} onClose={()=>setOpen(false)}>
      {open && <iframe src="/assets/medhunt/prototype/Main.dc.html" title="MedHunt interactive prototype" className={styles.modalFrame}/>}
    </AffinaPrototypeModal>
  </section>;
}
