import Image from "next/image";
import { Closing } from "@/components/site/closing";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CrossingHeader } from "@/components/site/crossing-header";
import { photos } from "@/content/images";
import { compare, containers, freight, quote } from "@/content/freight";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Freight Forwarding",
  description: "Sea and air freight between your supplier and Sri Lanka, in full or shared containers. Compare the two and see what we need for a quote.",
  path: "/services/freight-forwarding",
});

/** A container seen from above. Your cargo is blue; other people's is grey. */
function Plan({ yours }: { yours: number }) {
  return (
    <svg aria-hidden viewBox="0 0 640 156" className="w-full">
      <rect x="3" y="3" width="612" height="150" rx="4" className="fill-night stroke-mist" strokeWidth="3" />
      <path d="M615 6h16v66h-16M615 84h16v66h-16" className="fill-none stroke-mist" strokeWidth="3" />
      {Array.from({ length: 20 }, (_, i) => {
        const [col, row] = [Math.floor(i / 2), i % 2];
        const mine = i < yours;
        return (
          <g key={i} className={mine ? "fill-blue stroke-night" : "fill-line stroke-edge"} strokeWidth="1.5">
            <rect x={14 + col * 59.5} y={14 + row * 66} width="54" height="62" rx="2" />
            <path d={`M${14 + col * 59.5} ${45 + row * 66}h54M${41 + col * 59.5} ${14 + row * 66}v62`} />
          </g>
        );
      })}
    </svg>
  );
}

export default function FreightPage() {
  return (
    <>
      <CrossingHeader>
        <div>
          <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Freight Forwarding" }]} />
          <h1 className="mt-3 max-w-[15ch] display-page">{freight.title}</h1>
          <p className="lede mt-4 max-w-[36rem]">{freight.lede}</p>
        </div>
      </CrossingHeader>

      <section className="section bg-deep lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="shell">
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 className="display-2">{compare.title}</h2>
            <p className="lede">{compare.note}</p>
          </div>
          <table className="mt-12 w-full text-left max-lg:block">
            <thead className="max-lg:sr-only">
              <tr className="font-head text-foam">
                <th className="w-[26%] pb-5"><span className="sr-only">Question</span></th>
                <th scope="col" className="display-3 pb-5 pr-10">By sea</th>
                <th scope="col" className="display-3 pb-5">By air</th>
              </tr>
            </thead>
            <tbody className="max-lg:block">
              {compare.rows.map((r) => (
                <tr key={r.question} className="border-t border-line align-top max-lg:block max-lg:py-6">
                  <th scope="row" className="py-7 pr-10 font-normal max-lg:block max-lg:py-0 max-lg:pb-3">{r.question}</th>
                  {[["By sea", r.sea], ["By air", r.air]].map(([mode, text]) => (
                    <td key={mode} className="py-7 pr-10 text-lg leading-snug text-foam max-lg:block max-lg:py-1.5 max-lg:pr-0">
                      <span aria-hidden className="mr-2 text-mist lg:hidden">{mode}:</span>{text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section bg-night">
        <div className="shell">
          <h2 className="display-2 max-w-[18ch]">{containers.title}</h2>
          <p className="lede mt-5 max-w-[40rem]">{containers.text}</p>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-2">
            {[{ ...containers.full, yours: 20 }, { ...containers.shared, yours: 5 }].map((k) => (
              <div key={k.code}>
                <Plan yours={k.yours} />
                <h3 className="display-3 mt-6">{k.name} ({k.code})</h3>
                <p className="mt-2 max-w-[34rem]">{k.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
            {[["bg-blue", "Your goods"], ["border border-edge bg-line", "Other customers’ goods"]].map(([style, name]) => (
              <span key={name} className="inline-flex items-center gap-3"><span aria-hidden className={cn("size-5", style)} />{name}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-night">
        <Image src={photos.aircraftApron.src} alt={photos.aircraftApron.alt} fill sizes="100vw" quality={82} className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night from-30% via-night/70 to-night/20 max-lg:bg-night/75" />
        <div className="shell relative grid gap-x-20 gap-y-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="display-2">{quote.title}</h2>
            <p className="lede mt-4">{quote.text}</p>
            <ol className="mt-10 border-b border-edge/50">
              {quote.items.map((q, i) => (
                <li key={q.title} className="grid grid-cols-[2.5rem_1fr] border-t border-edge/50 py-5">
                  <span aria-hidden className="font-head text-xl font-semibold text-blue-text">{i + 1}</span>
                  <div><h3 className="text-lg font-semibold">{q.title}</h3><p className="mt-1">{q.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-6 lg:grid-rows-2">
            {[quote.time, quote.licence].map((f, i) => (
              <div key={f.value} className="glass flex flex-col justify-center rounded-2xl p-7 lg:p-10">
                <p className={cn("font-head text-[clamp(1.7rem,1.2rem+1.5vw,2.75rem)] font-semibold leading-none tracking-[-0.035em]", i ? "text-teal-text" : "text-blue-text")}>{f.value}</p>
                <h3 className="mt-4 text-lg font-semibold">{f.label}</h3>
                <p className="mt-2">{f.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Closing title="Have something to move?" text="Send us the details you have. We will suggest sea or air, and tell you why." />
    </>
  );
}
