"use client";

import { ArrowRight } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Model } from "@/components/models/model";
import { drawJourney, journeyStage } from "@/components/models/journey";
import { journey } from "@/content/home";
import { cn } from "@/lib/utils";

/** The page holds still while the visitor scrolls one shipment from supplier to door. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.round(journeyStage(v))));
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((i + 0.2) / 5) * (el.offsetHeight - innerHeight) });
  };
  return (
    <section ref={ref} aria-label={journey.title} className="journey relative bg-deep" style={{ height: "520svh" }}>
      <div className="journey-stage sticky top-0 flex h-svh flex-col justify-between overflow-hidden">
        <Model draw={drawJourney} label={journey.model} value={scrollYProgress} className="absolute inset-0" />
        <div aria-hidden data-needs-js className="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-deep to-transparent" />
        <h2 className="display-2 shell relative pt-28 lg:pt-30">{journey.title}</h2>
        <div className="relative bg-linear-to-t from-deep from-80% to-transparent pb-20 pt-12 lg:pb-18">
          <ol className="shell grid lg:grid-cols-5 lg:gap-x-4">
            {journey.stages.map((s, i) => {
              const on = i === active;
              const home = i >= 2;
              return (
                <li key={s.name} className={cn("flex flex-col max-lg:col-start-1 max-lg:row-start-1", !on && "journey-off")}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={on ? "step" : undefined}
                    className={cn("hidden min-h-11 w-full border-t-4 pt-3 text-left font-head text-base font-semibold transition-colors lg:block", i <= active ? (home ? "border-teal" : "border-blue") : "border-line", on ? "text-foam" : "text-mist hover:text-foam")}
                  >
                    {s.name}
                  </button>
                  <div className="journey-text lg:mt-2 lg:flex lg:grow lg:flex-col lg:items-start">
                    <p className={cn("mb-2 font-semibold lg:hidden", home ? "text-teal-text" : "text-blue-text")}>{i + 1} of 5: {s.name}</p>
                    <h3 className={cn("display-3 transition-colors", !on && "lg:text-mist")}>{s.title}</h3>
                    <p className="mt-2 max-w-[24rem]">{s.text}</p>
                    <Link href={s.href} className="text-link mt-2 inline-flex min-h-11 lg:mt-auto items-center gap-2">{s.action}<ArrowRight aria-hidden className="size-4" /></Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
