"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import styles from "./affina-prototype-modal.module.css";

export function AffinaPrototypeModal({ open, title, onClose, children }: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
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
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => { document.documentElement.style.overflow = previousOverflow; };
  }, [mounted, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const close = () => { onClose(); returnFocus.current?.focus({ preventScroll: true }); };
    dialog.addEventListener("close", close);
    return () => dialog.removeEventListener("close", close);
  }, [mounted, onClose]);

  if (!mounted) return null;
  return createPortal(<dialog ref={dialogRef} className={styles.dialog} aria-label={`${title} prototype`}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <div className={styles.shell} data-lenis-prevent>
      <div className={styles.bar}>
        <h2>{title}</h2>
        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close prototype"><X aria-hidden="true" size={22}/></button>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  </dialog>, document.body);
}
