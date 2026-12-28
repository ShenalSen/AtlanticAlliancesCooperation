import Image from "next/image";
import Link from "next/link";
import { allServices } from "@/content/services";
import { legalNav, mainNav, site } from "@/content/site";
import { CookieSettingsLink } from "./cookie-settings";
import { MotionToggle } from "./motion-toggle";
import { SocialLinks } from "./social-links";
import logo from "../../../public/brand/logo-dark.png";

const link = "inline-flex min-h-9 items-center underline-offset-4 hover:text-foam hover:underline";
const small = "inline-flex min-h-11 items-center underline-offset-4 hover:text-foam hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-line bg-night">
      <div className="shell grid gap-x-10 gap-y-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.2fr] lg:pt-20">
        <div>
          <Image src={logo} alt={site.name} sizes="260px" className="h-auto w-48" />
          <p className="mt-7 max-w-[20rem]">{site.tagline}</p>
          <SocialLinks className="mt-6" />
        </div>
        <nav aria-label="Company">
          <h2 className="font-semibold">Company</h2>
          <ul className="mt-4">
            {[{ label: "Home", href: "/" }, ...mainNav, { label: "Contact Us", href: "/contact" }].map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="font-semibold">Services</h2>
          <ul className="mt-4">
            {allServices.map((s) => <li key={s.name}><Link href={s.href} className={link}>{s.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="font-semibold">Contact</h2>
          <address className="mt-4 not-italic">
            <p>{site.address.street}, {site.address.locality}, {site.address.country}</p>
            <p className="mt-2"><a href={site.phone.href} className={link}>{site.phone.display}</a></p>
            <p><a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a></p>
            <p className="mt-2">{site.hours}</p>
          </address>
        </div>
      </div>
      <div className="shell">
        <div className="flex flex-col gap-x-10 gap-y-2 border-t border-line pb-24 pt-5 text-[0.9375rem] lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <ul className="flex flex-wrap gap-x-6">
            {legalNav.map((n) => <li key={n.href}><Link href={n.href} className={small}>{n.label}</Link></li>)}
            <li><CookieSettingsLink className={small}>Cookie Settings</CookieSettingsLink></li>
            <li><MotionToggle withText /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
