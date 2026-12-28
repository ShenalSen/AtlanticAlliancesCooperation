import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClientStrip } from "@/components/site/client-strip";
import { Closing } from "@/components/site/closing";
import { HeroGlobe } from "@/components/site/hero";
import { Journey } from "@/components/site/journey";
import { JsonLd } from "@/components/site/json-ld";
import { MotionToggle } from "@/components/site/motion-toggle";
import { Button } from "@/components/ui/button";
import { closing, hero, portfolio, reasons } from "@/content/home";
import { photos } from "@/content/images";
import { productGroups, productsPreview } from "@/content/products";
import { facts, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${site.shortName} | Importing, sourcing and freight in Sri Lanka`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/mark.png`,
  description: site.description,
  slogan: site.tagline,
  email: site.email,
  telephone: site.phone.href.replace("tel:", ""),
  sameAs: site.social.filter((s) => !s.placeholder).map((s) => s.href),
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.locality, addressCountry: site.address.countryCode },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organization} />

      <section className="first-screen relative flex flex-col justify-end overflow-hidden bg-night">
        <HeroGlobe />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night from-22% via-night/80 via-46% to-transparent to-62% lg:from-16% lg:via-night/65 lg:via-36% lg:to-60%" />
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[48%] bg-linear-to-r from-night/85 via-night/50 to-transparent lg:block" />
        <div className="shell relative grid gap-x-16 gap-y-6 pt-[42svh] lg:grid-cols-[1.55fr_1fr] lg:items-end lg:pt-10">
          <h1 className="display-1 max-w-[14ch]">{hero.title}</h1>
          <div className="lg:justify-self-end lg:pb-2">
            <p className="lede max-w-[27rem] text-foam">{hero.lede}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild><Link href="/contact">Send an Enquiry</Link></Button>
              <Button asChild variant="outline"><Link href="/services">Explore Our Services</Link></Button>
            </div>
          </div>
        </div>
        <div className="shell relative mt-8 pb-24 lg:mt-[4svh] lg:pb-6">
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 rounded-2xl glass px-6 py-4 lg:ml-10 lg:rounded-full lg:py-2 lg:pl-8 lg:pr-2">
            <dl className="flex flex-wrap gap-x-9 gap-y-1">
              {facts.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2.5">
                  <dt className="order-2">{s.label}</dt>
                  <dd className="font-head text-xl font-semibold text-foam">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-center gap-4 max-lg:hidden">
              <a href="#what-we-do" className="inline-flex min-h-11 items-center gap-2 font-semibold text-foam underline-offset-4 hover:underline">Read on<ArrowDown aria-hidden className="size-4" /></a>
              <MotionToggle />
            </div>
          </div>
        </div>
      </section>

      <section id="what-we-do" className="section bg-night lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="shell">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="display-2">{portfolio.title}</h2>
            <p className="lede">{portfolio.intro}</p>
          </div>
          <ul className="mt-12 border-b border-line lg:mt-16">
            {portfolio.items.map((p) => (
              <li key={p.title}>
                <Link href={p.href} className="group grid items-center gap-x-16 gap-y-2 border-t border-line py-7 transition-colors hover:bg-deep lg:grid-cols-[1.2fr_1fr_auto] lg:py-9">
                  <h3 className="text-[clamp(1.35rem,1rem+1.3vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em] transition-transform duration-500 lg:group-hover:translate-x-5">{p.title}</h3>
                  <p className="max-w-[32rem]">{p.text}</p>
                  <span className="mt-2 inline-flex items-center gap-2 font-semibold text-blue-text lg:mt-0 lg:pr-5">
                    <span className="lg:sr-only">{p.action}</span>
                    <ArrowRight aria-hidden className="size-5 lg:size-8" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Journey />

      <section className="grid bg-night lg:min-h-svh lg:grid-cols-[1fr_1.15fr]">
        <div className="relative flex min-h-[30rem] flex-col justify-end overflow-hidden">
          <Image src={photos.warehouseShelves.src} alt={photos.warehouseShelves.alt} fill sizes="(min-width: 1024px) 75vw, 130vw" quality={82} className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night from-8% via-night/55 via-45% to-night/10" />
          <div className="relative px-[clamp(1.25rem,4.5vw,5.5rem)] pb-12 lg:pb-20 min-[130rem]:pl-[calc((100vw-130rem)/2+5.5rem)]">
            <h2 className="display-2 max-w-[14ch]">{productsPreview.title}</h2>
            <p className="lede mt-4 max-w-[26rem] text-foam">{productsPreview.text}</p>
            <Button asChild className="mt-7"><Link href="/products">See all products</Link></Button>
          </div>
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,5rem)] py-14 lg:pb-14 lg:pt-28 min-[130rem]:pr-[calc((100vw-130rem)/2+5.5rem)]">
          {productGroups.map((g) => (
            <div key={g.name} className="grid gap-x-6 gap-y-1 border-t border-line py-[clamp(0.875rem,2.4svh,2rem)] first:border-t-0 sm:grid-cols-[11rem_1fr]">
              <h3 className="pt-2.5 font-sans text-base font-normal text-mist">{g.name}</h3>
              <ul>
                {g.items.map((p) => (
                  <li key={p.id}>
                    <Link href={`/products#${p.id}`} className="group -mx-4 flex min-h-11 items-center justify-between gap-4 rounded-xl px-4 py-1.5 transition-colors hover:bg-shelf focus-visible:bg-shelf">
                      <span className="display-3 font-head text-foam transition-transform duration-300 group-hover:translate-x-1.5">{p.name}</span>
                      <ArrowRight aria-hidden className="size-5 shrink-0 text-blue-text transition duration-300 lg:-translate-x-3 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-x-0 lg:group-focus-visible:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="relative flex flex-col justify-end overflow-hidden bg-night lg:min-h-svh">
        <Image src={photos.shipArriving.src} alt={photos.shipArriving.alt} fill sizes="(min-width: 1024px) 100vw, 170vw" quality={82} className="object-cover object-[72%_40%]" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night from-24% via-night/75 via-55% to-night/10 lg:from-14% lg:via-night/40 lg:via-45%" />
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-3/5 bg-linear-to-r from-night/85 to-transparent lg:block" />
        <div className="shell relative pb-12 pt-[46svh] lg:pb-10 lg:pt-28">
          <h2 className="display-2 max-w-[15ch]">{reasons.title}</h2>
          <p className="lede mt-5 max-w-[36rem] text-foam">{reasons.text}</p>
          <Link href="/why-choose-us" className="text-link mt-4 inline-flex min-h-11 items-center gap-2">Why choose us<ArrowRight aria-hidden className="size-4" /></Link>
          <ul className="mt-10 grid gap-x-12 gap-y-7 border-t border-edge/60 pt-7 lg:mt-[6svh] lg:grid-cols-3">
            {reasons.items.map((r) => (
              <li key={r.title}>
                <h3 className="display-3">{r.title}</h3>
                <p className="mt-1.5 max-w-[26rem] text-foam">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <ClientStrip />
      </section>

      <Closing {...closing} />
    </>
  );
}
