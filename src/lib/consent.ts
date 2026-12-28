import { useSyncExternalStore } from "react";
import { cookieGroups, type CookieGroupId } from "@/content/cookies";

/** Raise this when a group or its purpose changes, so that earlier choices no longer count. */
const CONSENT_VERSION = "1";
const CONSENT_COOKIE = "atlantic_consent";
const MAX_AGE = 180 * 24 * 60 * 60;

const optionalInUse = cookieGroups.filter((g) => g.inUse && g.id !== "necessary").map((g) => g.id);
const listeners = new Set<() => void>();

export function readCookie(name: string) {
  return document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);
}

export function writeCookie(name: string, value: string | null) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${value ?? ""}; Path=/; Max-Age=${value === null ? 0 : MAX_AGE}; SameSite=Lax${secure}`;
}

/** Stored as "<version>.<allowed groups>", for example "1.functional". Null means no choice yet. */
function storedChoice() {
  const [version, groups] = readCookie(CONSENT_COOKIE)?.split(".") ?? [];
  return version === CONSENT_VERSION ? (groups ?? "") : null;
}

/** False until the visitor has agreed. */
export function hasConsent(group: CookieGroupId) {
  return group === "necessary" || (optionalInUse.includes(group) && (storedChoice()?.split("-").includes(group) ?? false));
}

export function saveConsent(allowed: CookieGroupId[]) {
  writeCookie(CONSENT_COOKIE, `${CONSENT_VERSION}.${optionalInUse.filter((g) => allowed.includes(g)).join("-")}`);
  listeners.forEach((l) => l());
}

export const allOptional = optionalInUse;

export function onConsentChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Open state of the settings panel, shared by the corner button, the footer and the Cookie Policy. */
let panelOpen = false;
const panelListeners = new Set<() => void>();

export function setCookiePanelOpen(open: boolean) {
  panelOpen = open;
  panelListeners.forEach((l) => l());
}

export function useCookiePanelOpen() {
  return useSyncExternalStore(
    (l) => {
      panelListeners.add(l);
      return () => {
        panelListeners.delete(l);
      };
    },
    () => panelOpen,
    () => false,
  );
}
