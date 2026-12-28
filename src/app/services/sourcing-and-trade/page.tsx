import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { TradePanels } from "@/components/site/trade-panels";
import { sourcing } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Sourcing and Trade",
  description: "Global sourcing, import and export for businesses in Sri Lanka. Tell us what you need, and we look for a supplier that fits.",
  path: "/services/sourcing-and-trade",
});

export default function SourcingPage() {
  const { example } = sourcing;
  return (
    <>
      <StageHeader drawing="matching" label={sourcing.model} stages={sourcing.stages} layout="right">
        <PageTitle crumbs={[{ label: "Services", href: "/services" }, { label: "Sourcing and Trade" }]} title={sourcing.title} lede={sourcing.lede} />
      </StageHeader>

      <TradePanels />

      <section className="section relative overflow-hidden bg-night">
        <svg aria-hidden viewBox="0 0 900 620" className="absolute -right-24 top-0 h-full overflow-visible max-lg:opacity-40">
          <path d="M-560 722C-380 722 -300 560 -20 560C380 560 690 400 860 40" className="fill-none stroke-blue/60" strokeWidth="90" />
          <path d="M120 660C460 660 740 520 900 220" className="fill-none stroke-teal/60" strokeWidth="60" />
        </svg>
        <div className="shell relative grid items-center gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h2 className="display-2 max-w-[14ch]">{example.title}</h2>
            <p className="lede mt-4 max-w-[32rem]">{example.text}</p>
            <Link href="/products" className="text-link mt-4 inline-flex min-h-11 items-center">See products we already source</Link>
          </div>
          <div className="glass rounded-3xl p-6 lg:p-9">
            <p className="text-foam/85">{example.note}</p>
            <dl className="mt-3">
              {example.rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-foam/15 py-3.5">
                  <dt className="text-foam/85">{k}</dt>
                  <dd className="font-head font-semibold text-foam">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <Closing title="What are you looking for?" text="A name, a photo or a link is enough to start." />
    </>
  );
}
