import Image from "next/image";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { about } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import mark from "../../../public/brand/mark.png";

export const metadata = pageMetadata({
  title: "About Us",
  description: "Atlantic Alliances Cooperation is an importing and trading company based in Sri Lanka. Read who we are, our vision and mission, and what we are good at.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <StageHeader drawing="arcs" label={about.model} layout="open">
        <PageTitle crumbs={[{ label: "About Us" }]} title={about.title} lede={<span className="text-foam">{about.lede}</span>} />
      </StageHeader>

      <section className="on-light bg-foam text-line">
        <div className="shell section grid items-center gap-x-20 gap-y-10 lg:min-h-[80svh] lg:grid-cols-[1fr_1.25fr]">
          <Image src={mark} alt="" sizes="(min-width: 1024px) 34vw, 60vw" className="mx-auto h-auto w-3/5 lg:w-full lg:max-w-[30rem]" />
          <div>
            <h2 className="display-2 text-night">{about.story.title}</h2>
            {about.story.paragraphs.map((p) => <p key={p} className="lede mt-5 max-w-[42rem]">{p}</p>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night">
        <svg aria-hidden viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
          <path d="M-80 720C520 700 1080 520 1560 -60" className="fill-none stroke-blue/75" strokeWidth="130" />
          <path d="M160 880C760 850 1300 660 1700 160" className="fill-none stroke-teal/75" strokeWidth="96" />
        </svg>
        <div className="shell section relative grid gap-5 lg:min-h-[88svh] lg:grid-cols-2">
          {[about.vision, about.mission].map((v, i) => (
            <div key={v.title} className={`glass flex flex-col justify-between gap-14 rounded-3xl p-7 lg:p-12 ${i ? "lg:mt-24" : "lg:mb-24"}`}>
              <h2 className={`display-3 ${i ? "text-teal-text" : "text-blue-text"}`}>{v.title}</h2>
              <p className="font-head text-[clamp(1.3rem,1rem+1.1vw,2.1rem)] font-semibold leading-[1.28] tracking-[-0.02em] text-foam">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-deep">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.9fr]">
          <h2 className="display-2 max-w-[10ch]">{about.strengths.title}</h2>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {about.strengths.items.map((s) => (
              <li key={s.title} className="border-t-2 border-blue pt-5">
                <h3 className="display-3">{s.title}</h3>
                <p className="mt-2 max-w-[28rem]">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Let us work together" text="Whether you buy, sell or supply, we would like to hear from you." />
    </>
  );
}
