/* eslint-disable @next/next/no-img-element */
"use client";
import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./affina-brand-application.module.css";
import device from "./medhunt-prototype.module.css";
import { AffinaLegacyWebPreview } from "./affina-legacy-web-preview";
import { PrototypePreview } from "./prototype-preview";
import { AffinaPrototypeModal } from "./affina-prototype-modal";
import { ScreenFocusCarousel } from "./screen-focus-carousel";

const brandScreens = [
  {src:"/assets/affina/ai-journey/00-intro.webp",width:1533,height:3317,title:"Welcome",description:""},
  {src:"/assets/affina/ai-journey/01-insurance-type.webp",width:1533,height:3317,title:"Insurance type",description:""},
  {src:"/assets/affina/ai-journey/06-recommendations.webp",width:1533,height:3317,title:"Recommendations",description:""},
];

export function SilverDesktop({children,className="",screenLabel="Scroll the Web App review"}:{children?:ReactNode;className?:string;screenLabel?:string}) {
  const container = useRef<HTMLDivElement>(null);
  const [scale,setScale] = useState(0);
  useLayoutEffect(()=>{
    const element=container.current;
    if(!element) return;
    const resize=()=>setScale(element.clientWidth/640);
    resize();
    const observer=new ResizeObserver(resize);
    observer.observe(element);
    return ()=>observer.disconnect();
  },[]);
  return <div id={children?undefined:"affina-desktop-showcase"} ref={container} className={`${styles.desktop} ${className}`}>
    <div className={device.computer} style={{transform:`scale(${scale})`}}>
      <div className={device.frame}>
        <div className={device.screen}>{children?<div className={styles.desktopContent} data-lenis-prevent tabIndex={0} role="region" aria-label={screenLabel}>{children}</div>:<AffinaLegacyWebPreview/>}</div>
      </div>
      <div className={device.stand}/><div className={device.foot}/>
    </div>
  </div>;
}

export function SilverPhone({src,alt="",className="",children}:{src?:string;alt?:string;className?:string;children?:ReactNode}) {
  const scrollable = children != null;
  return <div className={`${styles.phone} ${className}`}>
    <div className={`${styles.phoneScreen} ${scrollable ? "" : styles.phoneScreenStatic}`} {...(scrollable ? { "data-lenis-prevent": true, tabIndex: 0, role: "region", "aria-label": alt ? `Scroll ${alt}` : "Scroll the Affina Pro review" } : {})}>{children??<img src={src} alt={alt} width={1533} height={3317} loading="lazy"/>}</div>
    <span className={styles.island} aria-hidden="true"/>
    <span className={styles.volume} aria-hidden="true"/>
    <span className={styles.power} aria-hidden="true"/>
  </div>;
}

export function AffinaBrandApplication() {
  const [activePrototype,setActivePrototype] = useState<"app"|null>(null);
  const [selectedScreen,setSelectedScreen] = useState(0);
  const openApp = (index:number) => { setSelectedScreen(index); setActivePrototype("app"); };
  return <div className={styles.showcase}>
    <div className={styles.intro}>
      <span className="project-section-marker">05 · Application</span>
      <h2 id="affina-application-title">Bringing the new brand into the app and website</h2>
      <p>I carried the new colors, typography, and visual elements into the app and website, adapting the layouts for mobile and desktop.</p>
    </div>
    <PrototypePreview className={`${styles.left} ${styles.phoneTrigger}`} onOpen={()=>openApp(0)}><SilverPhone src="/assets/affina/ai-journey/00-intro.webp" alt="Affina mobile welcome screen with the pink heart and shield"/></PrototypePreview>
    <PrototypePreview className={`${styles.right} ${styles.phoneTrigger}`} onOpen={()=>openApp(2)}><SilverPhone src="/assets/affina/ai-journey/06-recommendations.webp" alt="Affina mobile insurance recommendations"/></PrototypePreview>
    <div className={styles.lower}>
      <PrototypePreview className={styles.phoneTrigger} onOpen={()=>openApp(1)}><SilverPhone src="/assets/affina/ai-journey/01-insurance-type.webp" alt="Affina mobile insurance consultation"/></PrototypePreview>
      <img className={styles.mascot} src="/assets/affina/brand-rebuild/mascot-nova.png" alt="" width={1500} height={1800} loading="lazy"/>
    </div>
    <PrototypePreview className={styles.desktopTrigger} href="https://www.affina.com.vn/" label="Explore Affina website"><SilverDesktop/></PrototypePreview>
    <AffinaPrototypeModal open={activePrototype!==null} title="Affina app" onClose={()=>setActivePrototype(null)}>
      {activePrototype==="app" && <ScreenFocusCarousel key={selectedScreen} initialIndex={selectedScreen} screens={brandScreens} device="mobile" fit="contain" autoplay={false} label="Affina app screens"/>}
    </AffinaPrototypeModal>
  </div>;
}
