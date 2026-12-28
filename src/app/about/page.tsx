import Image from "next/image";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { StageHeader } from "@/components/site/stage-header";
import { photos } from "@/content/images";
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

      <section className="on-light relative overflow-hidden bg-foam text-line">
        <Image src={photos.sigiriya.src} alt={photos.sigiriya.alt} fill sizes="(min-width: 1024px) 100vw, 170vw" quality={82} className="object-cover object-[56%_38%]" />
        {/* The light layer: thickest at the top, thin enough below to let the landscape through. */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-foam from-10% via-foam/72 via-55% to-foam/25" />
        <div className="shell section relative grid items-center gap-x-20 gap-y-10 lg:min-h-svh lg:grid-cols-[1fr_1.25fr]">
          <Image src={mark} alt="" sizes="(min-width: 1024px) 30vw, 55vw" className="mx-auto h-auto w-1/2 lg:w-full lg:max-w-[25rem]" />
          <div className="glass-light rounded-3xl p-7 lg:max-w-[50rem] lg:p-12">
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
        <div className="shell section relative grid gap-5 lg:min-h-svh lg:grid-cols-2">
          {[{ ...about.vision, photo: photos.earthLights, position: "50% 60%" }, { ...about.mission, photo: photos.handshake, position: "50% 45%" }].map((v, i) => (
            <div key={v.title} className={`glass flex flex-col overflow-hidden rounded-3xl ${i ? "lg:mt-20" : "lg:mb-20"}`}>
              <div className="relative min-h-52 grow mask-b-from-55% mask-b-to-100% lg:min-h-64">
                <Image src={v.photo.src} alt={v.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={82} className="object-cover" style={{ objectPosition: v.position }} />
              </div>
              <div className="p-7 pt-4 lg:min-h-64 lg:p-11 lg:pt-5">
                <h2 className={`display-3 ${i ? "text-teal-text" : "text-blue-text"}`}>{v.title}</h2>
                <p className="mt-3 font-head text-[clamp(1.25rem,1rem+0.95vw,1.9rem)] font-semibold leading-[1.3] tracking-[-0.02em] text-foam">{v.text}</p>
              </div>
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
