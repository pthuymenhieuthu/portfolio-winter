"use client";
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import device from "./affina-brand-application.module.css";
import styles from "./affina-healthcare-showcase.module.css";

const screens = [
  { title: "Affina Home", image: "home-prelogin.png", width: 1054, height: 4096, label: "Scroll the Affina Home design" },
  { title: "Health tab", image: "health-tab.png", width: 600, height: 4096, label: "Scroll the Health tab design", note: "Planned for early 2027" },
];

export function AffinaHealthcareShowcase({referenceDevice,interactive=false,modal=false}:{referenceDevice?:{width:number;height:number};interactive?:boolean;modal?:boolean}) {
  return <div className={`${styles.pair} ${modal ? styles.pairModal : ""}`} style={referenceDevice?{"--reference-phone-width":`${referenceDevice.width}px`,"--reference-phone-height":`${referenceDevice.height}px`} as CSSProperties:undefined}>
    {screens.map((screen,index)=><figure key={screen.image}>
      <figcaption className={styles.caption}><span>{screen.title}</span><small>{screen.note ?? "\u00a0"}</small></figcaption>
      <div className={`${device.phone} ${styles.deviceFrame}`}>
        <div className={`${styles.viewport} ${interactive ? "" : styles.viewportStatic}`} role={interactive?"region":undefined} tabIndex={interactive?0:undefined} aria-label={interactive?screen.label:undefined} data-healthcare-screen={index} {...(interactive?{"data-lenis-prevent":true}:{})}>
          <img className={styles.artwork} src={`/assets/affina/product-review/${screen.image}`} width={screen.width} height={screen.height} alt={`${screen.title} from the selected Figma design`} loading="lazy"/>
        </div>
        <span className={device.island} aria-hidden="true"/><span className={device.volume} aria-hidden="true"/><span className={device.power} aria-hidden="true"/>
      </div>
    </figure>)}
  </div>;
}
