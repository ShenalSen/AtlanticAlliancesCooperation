export type CookieGroupId = "necessary" | "functional" | "analytics" | "marketing";

type CookieGroup = {
  id: CookieGroupId;
  name: string;
  text: string;
  /** Only groups in use get a switch. Nobody is asked to agree to something the site does not do. */
  inUse: boolean;
  cookies: { name: string; purpose: string; lasts: string }[];
};

/**
 * Every cookie the site can set. The settings panel and the Cookie Policy both read this list.
 *
 * To add analytics later: list its cookies, set `inUse` to true, raise CONSENT_VERSION in
 * src/lib/consent.ts so visitors are asked again, and load the script only while
 * `hasConsent("analytics")` is true.
 */
export const cookieGroups: CookieGroup[] = [
  {
    id: "necessary",
    name: "Strictly necessary",
    text: "Stores the choice you make here so we can respect it.",
    inUse: true,
    cookies: [{ name: "atlantic_consent", purpose: "Remembers your cookie choices. Set only when you save them.", lasts: "180 days" }],
  },
  {
    id: "functional",
    name: "Functional",
    text: "Remembers that you paused the animations, so they stay paused on your next visit.",
    inUse: true,
    cookies: [{ name: "atlantic_motion", purpose: "Remembers that you paused the animations. Set only if you allow functional cookies.", lasts: "180 days" }],
  },
  { id: "analytics", name: "Analytics", text: "Would measure how the website is used. We do not use any.", inUse: false, cookies: [] },
  { id: "marketing", name: "Marketing", text: "Would be used for advertising. We do not use any.", inUse: false, cookies: [] },
];
