"use client";

import type { ReactNode } from "react";
import styles from "./prototype-preview.module.css";

export function PrototypePreview({children,onOpen,href,className="",label="Open full prototype"}:{children:ReactNode;onOpen?:()=>void;href?:string;className?:string;label?:string}) {
  return <div className={`${styles.preview} ${className}`}>
    {children}
    {href ? <a className={styles.overlay} href={href} target="_blank" rel="noopener noreferrer"><span>{label} ↗</span></a>
      : <button className={styles.overlay} type="button" onClick={onOpen}><span>{label} ↗</span></button>}
  </div>;
}
