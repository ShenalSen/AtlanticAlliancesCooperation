import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";
import { CookieSettingsLink } from "@/components/site/cookie-settings";
import { cookieGroups } from "@/content/cookies";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "The cookies the Atlantic Alliances website can set, what each one does, how long it lasts and how to change your choice.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" updated="28 December 2026">
      <p>
        Cookies are small files a website can store in your browser. They can keep a site working, remember preferences or measure and track
        visits.
      </p>

      <h2>How this website uses cookies</h2>
      <p>
        We set no cookies when you arrive. A cookie is stored only after you save a choice in Cookie Settings. Optional cookies stay off unless you
        allow them.
      </p>
      <p>
        We do not use analytics or marketing cookies. Fonts and images are served from this website, and there are no embedded maps, videos or
        social media widgets.
      </p>

      <h2>Cookies we use</h2>
      <ul>
        {cookieGroups.flatMap((g) =>
          g.cookies.map((c) => (
            <li key={c.name}>
              <strong>{c.name}</strong> ({g.name.toLowerCase()}): {c.purpose} Kept for {c.lasts}.
            </li>
          )),
        )}
      </ul>

      <h2>Changing your choice</h2>
      <p>
        <CookieSettingsLink className="text-link">Open Cookie Settings</CookieSettingsLink> to allow or refuse optional cookies at any time. The
        same settings are behind the cookie button at the bottom left of every page. If you withdraw your permission, the functional cookie is
        deleted. You can also delete cookies in your browser.
      </p>

      <h2>Links to other websites</h2>
      <p>If you follow a link to another website, such as Facebook or Google Maps, that site may set its own cookies under its own policy.</p>

      <h2>If this changes</h2>
      <p>
        We may later want to measure how the site is used, for example with an analytics service. If we do, we will update this page first, ask
        for your consent before any optional cookie is set, and let you refuse or change your mind at any time.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>. Our{" "}
        <Link href="/privacy-policy" className="text-link">Privacy Policy</Link> explains how we handle the details you send us.
      </p>
    </LegalPage>
  );
}
