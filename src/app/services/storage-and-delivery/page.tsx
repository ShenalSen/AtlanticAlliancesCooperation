import Image from "next/image";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { photos } from "@/content/images";
import { storage } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Storage and Delivery",
  description: "Warehousing and distribution, transport and door-to-door delivery in Sri Lanka. Store your goods with us or have them brought straight to you.",
  path: "/services/storage-and-delivery",
});

export default function StoragePage() {
  const { parts, before } = storage;
  return (
    <>
      <StageHeader drawing="dispatch" label={storage.model} stages={storage.stages} layout="left">
        <PageTitle crumbs={[{ label: "Services", href: "/services" }, { label: "Storage and Delivery" }]} title={storage.title} lede={storage.lede} />
      </StageHeader>

      <section className="grid bg-deep lg:grid-cols-[1fr_1.5fr]">
        <div className="relative min-h-[60svh] lg:min-h-svh">
          <Image src={photos.warehouseAisle.src} alt={photos.warehouseAisle.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" quality={82} className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-16 lg:py-24">
          <h2 className="display-2">{parts.title}</h2>
          <ul className="mt-10 space-y-10">
            {parts.items.map((s) => (
              <li key={s.title} className="border-l-2 border-teal pl-6">
                <h3 className="display-3">{s.title}</h3>
                <p className="mt-2 max-w-[40rem]">{s.text}</p>
                <p className="mt-2 text-teal-text">{s.when}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-night">
        <div className="shell">
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2 lg:items-end">
            <h2 className="display-2">{before.title}</h2>
            <p className="lede max-w-[34rem]">{before.text}</p>
          </div>
          <dl className="mt-12 grid gap-x-12 gap-y-8 border-t border-line pt-8 lg:grid-cols-3">
            {before.items.map(([k, v]) => (
              <div key={k}>
                <dt className="font-head text-lg font-semibold text-teal-text">{k}</dt>
                <dd className="display-3 mt-2 font-head text-foam">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Closing title="Where should it go?" text="Tell us what is arriving and when. We will plan the storage and the delivery." />
    </>
  );
}
