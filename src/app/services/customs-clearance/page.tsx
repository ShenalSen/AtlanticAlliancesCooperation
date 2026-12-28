import Image from "next/image";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { photos } from "@/content/images";
import { customs } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Customs Clearance",
  description: "Customs documents and clearance for goods entering Sri Lanka. See the usual documents, who prepares them, and what slows goods down.",
  path: "/services/customs-clearance",
});

export default function CustomsPage() {
  const { documents, delays } = customs;
  return (
    <>
      <StageHeader drawing="clearance" label={customs.model} stages={customs.stages} layout="bottom">
        <PageTitle crumbs={[{ label: "Services", href: "/services" }, { label: "Customs Clearance" }]} title={customs.title} lede={customs.lede} className="grid gap-x-16 lg:grid-cols-[1.3fr_1fr] lg:items-end [&>nav]:lg:col-span-2 [&>p]:lg:justify-self-end" />
      </StageHeader>

      <section className="section bg-night">
        <div className="shell">
          <h2 className="display-2">{documents.title}</h2>
          <p className="mt-4 max-w-[44rem]">
            {documents.note} You can also check with <a className="text-link" href={documents.link.href} target="_blank" rel="noopener noreferrer">{documents.link.label}<span className="sr-only"> (opens in a new tab)</span></a>.
          </p>
          <ol className="mt-10 border-b border-line">
            {documents.rows.map((d) => (
              <li key={d.name} className="grid gap-x-10 gap-y-1 border-t border-line py-6 lg:grid-cols-[1.3fr_1fr_1.5fr] lg:items-baseline">
                <h3 className="display-3">{d.name}</h3>
                <p className="text-blue-text">From: {d.from}</p>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative flex items-end overflow-hidden bg-night lg:min-h-[86svh]">
        <Image src={photos.shipAtBerth.src} alt={photos.shipAtBerth.alt} fill sizes="(min-width: 1024px) 100vw, 170vw" quality={82} className="object-cover object-[70%_50%]" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night via-night/30 to-night/40" />
        <div className="shell relative pb-20 pt-56 lg:pb-16">
          <h2 className="display-2">{delays.title}</h2>
          <ul className="mt-7 grid gap-3 lg:grid-cols-3">
            {delays.items.map((d) => (
              <li key={d.title} className="glass rounded-2xl p-6">
                <h3 className="display-3">{d.title}</h3>
                <p className="mt-2 text-foam/85">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Have a shipment on the way?" text="Send us the invoice and packing list. We will tell you what is missing." />
    </>
  );
}
