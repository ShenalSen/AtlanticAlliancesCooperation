import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { sourcing } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Sourcing and Trade",
  description: "Global sourcing, import and export for businesses in Sri Lanka. Tell us what you need, and we look for a supplier that fits.",
  path: "/services/sourcing-and-trade",
});

export default function SourcingPage() {
  const { trade, example } = sourcing;
  return (
    <>
      <StageHeader drawing="matching" label={sourcing.model} stages={sourcing.stages} layout="right">
        <PageTitle crumbs={[{ label: "Services", href: "/services" }, { label: "Sourcing and Trade" }]} title={sourcing.title} lede={sourcing.lede} />
      </StageHeader>

      <section className="grid lg:min-h-[70svh] lg:grid-cols-2">
        <h2 className="sr-only">{trade.title}</h2>
        {trade.items.map((d, i) => {
          const Icon = i ? ArrowUpRight : ArrowDownLeft;
          return (
            <div key={d.title} className={`flex flex-col justify-end px-[clamp(1.25rem,4.5vw,5.5rem)] pb-14 pt-16 lg:pb-20 ${i ? "bg-shelf" : "bg-deep"}`}>
              <Icon aria-hidden strokeWidth={1.1} className={`-ml-4 size-32 lg:-ml-8 lg:size-56 ${i ? "text-teal" : "text-blue"}`} />
              <h3 className="display-2 mt-6">{d.title}</h3>
              <p className="lede mt-3 max-w-[34rem]">{d.text}</p>
            </div>
          );
        })}
      </section>

      <section className="section relative overflow-hidden bg-night">
        <svg aria-hidden viewBox="0 0 900 620" className="absolute -right-24 top-0 h-full max-lg:opacity-40">
          <path d="M-20 560C380 560 690 400 860 40" className="fill-none stroke-blue/60" strokeWidth="90" />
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
