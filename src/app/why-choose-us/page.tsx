import { ArrowRight } from "lucide-react";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { why } from "@/content/pages";
import { facts } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Why Choose Us",
  description: "Five reasons to work with Atlantic Alliances: a reliable global network, end-to-end solutions, competitive options, transparency and lasting support.",
  path: "/why-choose-us",
});

export default function WhyPage() {
  return (
    <>
      <StageHeader drawing="bridge" label={why.model} stages={why.stages} layout="bottom">
        <PageTitle crumbs={[{ label: "Why Choose Us" }]} title={why.title} lede={why.lede} className="[&>h1]:lg:max-w-none [&>p]:lg:max-w-none" />
      </StageHeader>

      <section className="section bg-deep">
        <div className="shell">
          <h2 className="display-2">{why.notice.title}</h2>
          <ul className="mt-10 border-b border-line lg:mt-14">
            {why.notice.rows.map(([before, after]) => (
              <li key={after} className="grid items-center gap-x-8 gap-y-2 border-t border-line py-6 lg:grid-cols-[1fr_auto_1.25fr]">
                <p>{before}</p>
                <ArrowRight aria-hidden className="size-5 text-teal max-lg:hidden" />
                <p className="display-3 font-head text-foam">{after}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-night">
        <div className="shell grid items-end gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="display-2">{why.proof.title}</h2>
            <p className="lede mt-4 max-w-[28rem]">{why.proof.text}</p>
          </div>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {facts.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-b-2 border-teal pb-5">
                <dt>{s.label}</dt>
                <dd className="font-head text-[clamp(2.75rem,1.6rem+3.6vw,5.25rem)] font-semibold leading-none tracking-[-0.045em] text-foam">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Closing title="Put us to the test" text="Send us one order. See how we handle it, then decide." />
    </>
  );
}
