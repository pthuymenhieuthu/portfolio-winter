"use client";

import { useSyncExternalStore } from "react";

let active = false;
export const pageNavigationEvent = "portfolio:navigate";

export function requestPageTransition(href: string) {
  const event = new CustomEvent(pageNavigationEvent, { detail: href, cancelable: true });
  return !window.dispatchEvent(event);
}
const listeners = new Set<() => void>();

export function setPageTransitionActive(value: boolean) {
  if (active === value) return;
  active = value;
  document.documentElement.toggleAttribute("data-page-transition", value);
  listeners.forEach(listener => listener());
}

export function usePageTransitionActive() {
  return useSyncExternalStore(
    listener => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => active,
    () => false,
  );
}
