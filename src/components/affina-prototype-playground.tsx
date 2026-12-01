"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import styles from "./affina-prototype-playground.module.css";

export function AffinaPrototypePlayground({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  const area = useRef<HTMLElement>(null);
  const pointer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = area.current;
    const cursor = pointer.current;
    if (!section || !cursor) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lastPosition: { x: number; y: number } | null = null;
    const frameDocuments = new Set<Document>();
    const hide = () => {
      delete cursor.dataset.visible;
      delete cursor.dataset.pressed;
      frameDocuments.forEach(doc => doc.documentElement.classList.remove("affina-playground-pointer-active"));
    };
    const move = (x: number, y: number) => {
      if (!fine.matches) return hide();
      lastPosition = { x, y };
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursor.dataset.visible = "true";
      cursor.dataset.flip = String(x > window.innerWidth - 170);
    };
    const leave = () => { lastPosition = null; hide(); };
    const parentMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return leave();
      lastPosition = { x: event.clientX, y: event.clientY };
      if (!(event.target instanceof Node) || !section.contains(event.target)) return hide();
      move(event.clientX, event.clientY);
    };
    const syncAfterScroll = () => {
      if (!lastPosition || !fine.matches) return hide();
      const target = document.elementFromPoint(lastPosition.x, lastPosition.y);
      if (target && section.contains(target)) move(lastPosition.x, lastPosition.y);
      else hide();
    };
    const press = () => { cursor.dataset.pressed = "true"; };
    const release = () => { delete cursor.dataset.pressed; };
    window.addEventListener("pointermove", parentMove);
    section.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("scroll", syncAfterScroll, true);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", hide);
    fine.addEventListener("change", leave);

    const detachFrames = Array.from(section.querySelectorAll("iframe")).map(frame => {
      let clean = () => {};
      const attach = () => {
        clean();
        let doc: Document | null = null;
        try { doc = frame.contentDocument; } catch { return; }
        if (!doc) return;
        const style = doc.createElement("style");
        style.textContent = "@media (hover: hover) and (pointer: fine) { html.affina-playground-pointer-active, html.affina-playground-pointer-active * { cursor: none !important; } }";
        doc.head.appendChild(style);
        frameDocuments.add(doc);
        const frameMove = (event: PointerEvent) => {
          const rect = frame.getBoundingClientRect();
          move(rect.left + event.clientX * rect.width / frame.clientWidth, rect.top + event.clientY * rect.height / frame.clientHeight);
          doc?.documentElement.classList.add("affina-playground-pointer-active");
        };
        doc.addEventListener("pointermove", frameMove);
        doc.addEventListener("pointerleave", hide);
        doc.addEventListener("pointerdown", press);
        doc.addEventListener("pointerup", release);
        clean = () => {
          style.remove();
          doc?.documentElement.classList.remove("affina-playground-pointer-active");
          if (doc) frameDocuments.delete(doc);
          doc?.removeEventListener("pointermove", frameMove);
          doc?.removeEventListener("pointerleave", hide);
          doc?.removeEventListener("pointerdown", press);
          doc?.removeEventListener("pointerup", release);
        };
      };
      frame.addEventListener("load", attach);
      attach();
      return () => { frame.removeEventListener("load", attach); clean(); };
    });
    return () => {
      detachFrames.forEach(detach => detach());
      window.removeEventListener("pointermove", parentMove);
      section.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("scroll", syncAfterScroll, true);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", hide);
      fine.removeEventListener("change", leave);
    };
  }, []);

  return <section ref={area} id={id} className={`${styles.section} ${className}`} aria-label="Prototype Playground">
    <h3 className={styles.title}>Prototype Playground</h3>
    <div className={styles.stage}>{children}</div>
    <div ref={pointer} className={styles.pointer} aria-hidden="true">
      <div className={styles.pointerBody}>
        <svg className={styles.pointerArrow} viewBox="0 0 24 24" width="28" height="28">
          <path className={styles.pointerEdge} d="M4.2 3.3 20.1 9.6 13.3 12.3 10.6 19.2Z" />
          <path className={styles.pointerFill} d="M4.2 3.3 20.1 9.6 13.3 12.3 10.6 19.2Z" />
        </svg>
        <span className={styles.pointerLabel}>You</span>
      </div>
    </div>
  </section>;
}
