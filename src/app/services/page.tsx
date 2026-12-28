import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { photos } from "@/content/images";
import { services } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Services",
  description: "Global sourcing, import and export, freight forwarding, customs clearance, warehousing, transport and door-to-door delivery in Sri Lanka.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="first-screen relative flex flex-col justify-end overflow-hidden bg-night">
        <Image src={photos.portAerial.src} alt={photos.portAerial.alt} fill preload sizes="(min-width: 1024px) 100vw, 170vw" quality={82} className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-night/85 via-night/35 to-night" />
        <div className="shell relative grid gap-10 pb-24 pt-10 lg:grow lg:grid-rows-[1fr_auto] lg:gap-4 lg:pb-[4.75rem] lg:pt-0">
          <PageTitle crumbs={[{ label: "Services" }]} title={services.title} lede={<span className="text-foam">{services.lede}</span>} className="self-end lg:self-center [&>h1]:lg:max-w-none" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.35fr]">
            {services.groups.map((g) => (
              <li key={g.href} className="flex">
                <Link href={g.href} className="glass group flex w-full flex-col rounded-2xl p-6 transition-colors hover:border-foam/50 [@media(max-height:760px)]:p-5">
                  {g.items.map(([name, text]) => (
                    <span key={name} className="mb-4 block [@media(max-height:760px)]:mb-2.5">
                      <span className="block font-head text-[1.0625rem] font-semibold text-foam">{name}</span>
                      <span className="mt-0.5 block text-base leading-snug text-foam/85">{text}</span>
                    </span>
                  ))}
                  <span className="mt-auto inline-flex items-center gap-2 font-semibold text-blue-text">{g.action}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-night">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.8fr]">
          <h2 className="display-2 max-w-[12ch]">{services.helpTitle}</h2>
          <ul className="border-b border-line">
            {services.help.map((q) => (
              <li key={q.need}>
                <Link href={q.href} className="flex flex-col justify-between gap-x-8 gap-y-1 border-t border-line py-5 transition-colors hover:bg-deep sm:flex-row sm:items-center">
                  <span className="font-head text-lg font-semibold text-foam">{q.need}</span>
                  <span className="inline-flex shrink-0 items-center gap-2 font-semibold text-blue-text sm:pr-3">{q.answer}<ArrowRight aria-hidden className="size-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Tell us where you are stuck" text="Describe the situation in a few words. We will tell you what we would do first." />
    </>
  );
}
