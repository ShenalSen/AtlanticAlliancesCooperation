import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/site/contact-form";
import { PageTitle } from "@/components/site/page-title";
import { SocialLinks } from "@/components/site/social-links";
import { photos } from "@/content/images";
import { contact } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact Atlantic Alliances Cooperation in Colombo 12, Sri Lanka, about products, freight, customs, storage or delivery.",
  path: "/contact",
});

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.locality}, ${site.address.country}`)}`;
const link = "underline decoration-foam/40 underline-offset-4 hover:decoration-foam";

export default function ContactPage() {
  const details = [
    { icon: Phone, name: "Phone", value: <a href={site.phone.href} className={link}>{site.phone.display}</a> },
    { icon: Mail, name: "Email", value: <a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a> },
    { icon: MapPin, name: "Address", value: <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={link}>{site.address.street}, {site.address.locality}, {site.address.country}<span className="sr-only"> (opens Google Maps in a new tab)</span></a> },
    { icon: Clock, name: "Business hours", value: site.hours },
  ];
  return (
    <section className="relative bg-night">
      <div className="absolute inset-0 overflow-hidden">
        <div className="sticky top-0 h-svh">
          <Image src={photos.wingClouds.src} alt={photos.wingClouds.alt} fill preload sizes="(min-width: 1024px) 100vw, 170vw" quality={82} className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night/80 via-night/45 to-night/30" />
        </div>
      </div>
      <div className="shell relative grid gap-x-16 gap-y-10 pb-28 pt-28 lg:grid-cols-[1fr_1.25fr] lg:pb-24 lg:pt-32">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <PageTitle crumbs={[{ label: "Contact Us" }]} title={contact.title} lede={<span className="text-foam">{contact.lede}</span>} />
          <dl className="mt-9 space-y-5">
            {details.map(({ icon: Icon, name, value }) => (
              <div key={name} className="relative pl-9">
                <dt className="text-foam/85"><Icon aria-hidden className="absolute left-0 top-1 size-5 text-blue-text" />{name}</dt>
                <dd className="font-semibold text-foam">{value}</dd>
              </div>
            ))}
          </dl>
          <SocialLinks className="mt-8" />
        </div>
        <div className="glass rounded-3xl p-5 sm:p-8 lg:p-10">
          <h2 id="form-title" className="display-3 mb-6">Send an enquiry</h2>
          <Suspense><ContactForm /></Suspense>
          <noscript><p>The form needs JavaScript. Please email or call us instead.</p></noscript>
        </div>
      </div>
    </section>
  );
}
