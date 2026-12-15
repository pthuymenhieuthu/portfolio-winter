"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { pageNavigationEvent, setPageTransitionActive } from "@/lib/page-transition";

const isProjectPage = (path: string) => /^\/(blog|experiments)\/[^/]+/.test(path);
type HistoryNavigation = EventTarget & { currentEntry?: { index: number } };
type TraverseEvent = Event & {
  navigationType: string;
  destination: { url: string; index: number; sameDocument: boolean };
};

type NativeViewTransition = { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void>) => NativeViewTransition;
};

// Native View Transitions suppress painting while their update callback runs.
// Yield with a task rather than waiting for a frame that the browser may defer.
const settleLayout = () => new Promise<void>(resolve => setTimeout(resolve, 0));

async function destinationReady() {
  // Let route scroll restoration and layout effects finish before taking the new snapshot.
  await settleLayout();
  const images = Array.from(document.images).filter(image => {
    if (image.closest("[data-page-snapshot]")) return false;
    const rect = image.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
  }).slice(0, 3);
  const cleanups: (() => void)[] = [];
  const loaded = images.map(image => new Promise<void>(resolve => {
    const decode = () => { void image.decode().catch(() => {}).then(resolve); };
    if (image.complete) decode();
    else {
      const finish = () => {
        image.removeEventListener("load", finish);
        image.removeEventListener("error", finish);
        decode();
      };
      cleanups.push(() => { image.removeEventListener("load", finish); image.removeEventListener("error", finish); });
      image.addEventListener("load", finish, { once: true });
      image.addEventListener("error", finish, { once: true });
    }
  }));
  let timer = 0;
  await Promise.race([
    Promise.all([...loaded, document.fonts.ready]),
    // A slow hero image should not hold the entire navigation in a frozen frame.
    new Promise<void>(resolve => { timer = window.setTimeout(resolve, 450); }),
  ]);
  clearTimeout(timer);
  cleanups.forEach(cleanup => cleanup());
  await settleLayout();
}

function snapshotVisiblePage() {
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.dataset.pageSnapshot = "";
  layer.inert = true;
  layer.style.cssText = "position:fixed;inset:0;z-index:1000;overflow:hidden;pointer-events:auto;background:white";
  const scrollPositions: [HTMLElement, number, number][] = [];
  const copyVisible = (element: HTMLElement): HTMLElement | null => {
    if (["SCRIPT", "LINK", "STYLE", "DIALOG"].includes(element.tagName) || element.hasAttribute("data-page-snapshot")) return null;
    const rect = element.getBoundingClientRect();
    // Keep offscreen block geometry, without cloning every screenshot, shader and control below it.
    const offscreen = rect.width > 0 && rect.height > 0 && (rect.bottom < 0 || rect.top > innerHeight);
    if (offscreen && element.matches("section,article,figure,li,tr,[data-screen-carousel]")) {
      const spacer = element.cloneNode(false) as HTMLElement;
      spacer.style.height = rect.height + "px";
      spacer.style.boxSizing = "border-box";
      return spacer;
    }
    const copy = element.cloneNode(false) as HTMLElement;
    if (element instanceof HTMLCanvasElement && copy instanceof HTMLCanvasElement) {
      try { copy.getContext("2d")?.drawImage(element, 0, 0); } catch { /* Retain the page's CSS background if a GPU surface cannot be copied. */ }
    } else {
      for (const child of Array.from(element.childNodes)) {
        const node = child instanceof HTMLElement ? copyVisible(child) : child.cloneNode(true);
        if (node) copy.appendChild(node);
      }
    }
    if (element.scrollTop || element.scrollLeft) scrollPositions.push([copy, element.scrollTop, element.scrollLeft]);
    return copy;
  };
  for (const child of Array.from(document.body.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const rect = child.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    const copy = copyVisible(child);
    if (!copy) continue;
    Object.assign(copy.style, { position: "absolute", top: rect.top + "px", left: rect.left + "px", width: rect.width + "px", height: rect.height + "px", margin: "0" });
    layer.appendChild(copy);
  }
  document.body.appendChild(layer);
  scrollPositions.forEach(([copy, top, left]) => { copy.scrollTop = top; copy.scrollLeft = left; });
  return layer;
}

export function PageRippleTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const readyRef = useRef<(() => void) | null>(null);
  const destinationRef = useRef("");
  const finishRef = useRef<(() => void) | null>(null);
  const currentPath = useRef(pathname);

  useEffect(() => {
    currentPath.current = pathname;
    if (pathname === destinationRef.current) {
      const ready = readyRef.current;
      readyRef.current = null;
      ready?.();
    } else if (finishRef.current) finishRef.current();
  }, [pathname]);

  useEffect(() => {
    const prefetched = new Set<string>();
    const skipEffect = window.matchMedia("(prefers-reduced-motion: reduce)");
    const internalLink = (target: EventTarget | null) => {
      const anchor = target instanceof Element ? target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return null;
      const url = new URL(anchor.href, location.href);
      return url.origin === location.origin && url.pathname !== location.pathname ? { anchor, url } : null;
    };
    const prefetch = (event: Event) => {
      const link = internalLink(event.target);
      if (!link || prefetched.has(link.url.pathname)) return;
      prefetched.add(link.url.pathname);
      router.prefetch(link.url.pathname + link.url.search);
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = internalLink(event.target);
      if (!link || skipEffect.matches) return;
      event.preventDefault(); event.stopPropagation();
      transitionTo(link.url, { back: link.anchor.relList.contains("prev") });
    };
    const onNavigate = (event: Event) => {
      if (skipEffect.matches || !(event instanceof CustomEvent)) return;
      const url = new URL(event.detail, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      event.preventDefault();
      transitionTo(url, { scroll: false });
    };
    const transitionTo = (url: URL, { scroll = true, back = false, traversal = false } = {}) => {
      if (finishRef.current) return;
      const fromTop = !back && isProjectPage(url.pathname);
      const destination = url.pathname + url.search + url.hash;
      destinationRef.current = url.pathname;
      let snapshot: HTMLElement | null = null;
      const animations: Animation[] = [];
      const slide = (outgoing: Element, incoming: Element | null, usePseudo = false) => {
        const exit = outgoing.animate(
          { transform: ["translateY(0)", fromTop ? "translateY(100%)" : "translateY(-100%)"] },
          { duration: 700, easing: "ease-in-out", fill: "both",
            pseudoElement: usePseudo ? "::view-transition-old(root)" : null }
        );
        animations.push(exit);
        if (incoming) animations.push(incoming.animate(
          { transform: [fromTop ? "translateY(-100vh)" : "translateY(100vh)", "translateY(0)"] },
          { duration: 600, easing: "ease", fill: "both",
            pseudoElement: usePseudo ? "::view-transition-new(root)" : null }
        ));
        return exit;
      };
      let native: NativeViewTransition | null = null;
      let release: (() => void) | null = null;
      let pushed = false;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        readyRef.current = null;
        release?.(); release = null;
        animations.forEach(animation => animation.cancel());
        snapshot?.remove();
        setPageTransitionActive(false);
        finishRef.current = null;
      };
      finishRef.current = finish;
      const timer = window.setTimeout(() => { native?.skipTransition(); finish(); }, 8000);
      const navigate = () => {
        pushed = true;
        router.push(destination, { scroll });
      };
      // History traversal already started. Capture the outgoing DOM synchronously
      // before Next restores the route, without adding another history entry.
      const startViewTransition = !traversal && (document as ViewTransitionDocument).startViewTransition;
      if (startViewTransition) {
        try {
          native = startViewTransition.call(document, () => new Promise<void>(resolve => {
            if (finished) return resolve();
            setPageTransitionActive(true);
            release = resolve;
            readyRef.current = () => { void destinationReady().then(resolve, resolve); };
            navigate();
          }));
          native.ready.then(() => {
            if (finished) return;
            slide(document.documentElement, document.documentElement, true);
          }).catch(() => { if (!finished && !pushed) navigate(); finish(); });
          native.finished.then(finish, finish);
        } catch { navigate(); finish(); }
        return;
      }
      snapshot = snapshotVisiblePage();
      setPageTransitionActive(true);
      readyRef.current = () => { void destinationReady().then(() => {
        if (finished || !snapshot) return;
        const animation = slide(snapshot, document.querySelector("[data-page-content]"));
        animation.finished.then(finish, finish);
      }, finish); };
      if (!traversal) navigate();
    };
    const cancel = () => finishRef.current?.();
    // The Navigation API fires before Next can replace the outgoing page.
    const navigation = (window as Window & { navigation?: HistoryNavigation }).navigation;
    const traverse = (url: URL, back: boolean) => {
      cancel();
      if (url.pathname === currentPath.current || skipEffect.matches) return;
      transitionTo(url, { back, traversal: true });
    };
    const onTraverse = (event: Event) => {
      const { navigationType, destination } = event as TraverseEvent;
      if (navigationType !== "traverse" || !destination.sameDocument) return;
      traverse(new URL(destination.url), destination.index < (navigation?.currentEntry?.index ?? Infinity));
    };
    const onPopState = () => traverse(new URL(location.href), true);
    const onEffectPreferenceChange = () => { if (skipEffect.matches) cancel(); };
    skipEffect.addEventListener("change", onEffectPreferenceChange);
    document.addEventListener("pointerover", prefetch, { passive: true });
    document.addEventListener("focusin", prefetch);
    document.addEventListener("touchstart", prefetch, { passive: true });
    document.addEventListener("click", onClick, true);
    if (navigation) navigation.addEventListener("navigate", onTraverse);
    else window.addEventListener("popstate", onPopState, true);
    window.addEventListener(pageNavigationEvent, onNavigate);
    return () => {
      document.removeEventListener("pointerover", prefetch);
      document.removeEventListener("focusin", prefetch);
      document.removeEventListener("touchstart", prefetch);
      document.removeEventListener("click", onClick, true);
      navigation?.removeEventListener("navigate", onTraverse);
      window.removeEventListener("popstate", onPopState, true);
      window.removeEventListener(pageNavigationEvent, onNavigate);
      skipEffect.removeEventListener("change", onEffectPreferenceChange);
      finishRef.current?.();
    };
  }, [router]);

  return null;
}
