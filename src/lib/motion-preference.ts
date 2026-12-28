import { useSyncExternalStore } from "react";
import { hasConsent, onConsentChange, readCookie, writeCookie } from "./consent";

/**
 * One switch for every looping animation on the site. It lasts for the visit, and is remembered
 * between visits only if functional cookies are allowed.
 */
const COOKIE = "atlantic_motion";
let paused = false;
const listeners = new Set<() => void>();

function apply(next: boolean) {
  paused = next;
  document.documentElement.dataset.motion = paused ? "paused" : "running";
  listeners.forEach((l) => l());
}

function remember() {
  if (paused && hasConsent("functional")) writeCookie(COOKIE, "paused");
  else if (readCookie(COOKIE)) writeCookie(COOKIE, null);
}

export function toggleMotion() {
  apply(!paused);
  remember();
}

/** Restores the saved preference and follows changes in consent. Called once, from the cookie settings component. */
export function startMotionPreference() {
  if (hasConsent("functional") && readCookie(COOKIE) === "paused") apply(true);
  return onConsentChange(remember);
}

export function useMotionPaused() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => paused,
    () => false,
  );
}
