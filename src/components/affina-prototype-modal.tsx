"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import styles from "./affina-prototype-modal.module.css";

export function AffinaPrototypeModal({ open, title, onClose, children, previewRef }: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  previewRef?: RefObject<HTMLElement>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.documentElement.style.overflow;
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const preview = previewRef?.current?.getBoundingClientRect();
      if (preview) {
        dialog.style.transformOrigin = `${preview.left + preview.width / 2}px ${preview.top + preview.height / 2}px`;
      }
      delete dialog.dataset.closing;
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => { document.documentElement.style.overflow = previousOverflow; };
  }, [mounted, open, previewRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const close = () => { onClose(); returnFocus.current?.focus({ preventScroll: true }); };
    dialog.addEventListener("close", close);
    return () => dialog.removeEventListener("close", close);
  }, [mounted, onClose]);

  const dismiss = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.dataset.closing) return;
    if (!previewRef || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    // Keep the iframe and focus trap alive until the exit finishes.
    dialog.dataset.closing = "true";
    const exit = dialog.animate(
      [{ opacity: 0, transform: "scale(.95)" }],
      { duration: 180, easing: "ease-in", fill: "forwards" }
    );
    exit.onfinish = () => {
      dialog.close();
      exit.cancel();
    };
  };

  if (!mounted) return null;
  return createPortal(<dialog ref={dialogRef} className={styles.dialog} aria-label={`${title} prototype`}
    data-zoom={previewRef ? "" : undefined}
    onCancel={event => { event.preventDefault(); dismiss(); }}
    onClick={event => { if (event.target === event.currentTarget) dismiss(); }}>
    <div className={styles.shell} data-lenis-prevent>
      <div className={styles.bar}>
        <h2>{title}</h2>
        <button type="button" onClick={dismiss} aria-label="Close prototype"><X aria-hidden="true" size={22}/></button>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  </dialog>, document.body);
}
