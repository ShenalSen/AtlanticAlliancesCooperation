"use client";

import { useState, type ReactNode } from "react";
import { drawArcs } from "@/components/models/arcs";
import { drawBridge } from "@/components/models/bridge";
import { drawClearance } from "@/components/models/clearance";
import { drawDispatch } from "@/components/models/dispatch";
import type { Draw } from "@/components/models/draw";
import { drawMatching } from "@/components/models/matching";
import { Model } from "@/components/models/model";
import { cn } from "@/lib/utils";
import { MotionToggle } from "./motion-toggle";

const drawings: Record<string, Draw> = { matching: drawMatching, clearance: drawClearance, dispatch: drawDispatch, arcs: drawArcs, bridge: drawBridge };

type Props = {
  drawing: "matching" | "clearance" | "dispatch" | "arcs" | "bridge";
  label: string;
  stages?: { title: string; text: string }[];
  /** right: text beside the drawing. left: the same, mirrored. bottom: drawing between the title and a row of stages. open: no stages. */
  layout: "right" | "left" | "bottom" | "open";
  children: ReactNode;
};

/** Top of an inner page. The drawing and the lines of text play in step, and either can lead. */
export function StageHeader({ drawing, label, stages = [], layout, children }: Props) {
  const [active, setActive] = useState(0);
  const side = layout === "right" || layout === "left";
  const model = (
    <Model draw={drawings[drawing]} label={label} stages={stages.length ? { count: stages.length, seconds: 5, active, onChange: setActive } : undefined} className="absolute inset-0" />
  );
  const list = stages.length > 0 && (
    <ol className={cn("grid gap-2.5", layout === "bottom" && (stages.length > 3 ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-3"))}>
      {stages.map((s, i) => (
        <li key={s.title} className="flex">
          <button
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn("glass w-full rounded-2xl px-5 py-3.5 text-left transition-colors", i === active ? "glass-lit text-foam" : "hover:border-foam/40")}
          >
            <span className="block font-head text-base font-semibold text-foam">{s.title}</span>
            <span className="mt-0.5 block text-base leading-snug">{s.text}</span>
          </button>
        </li>
      ))}
    </ol>
  );

  if (side) {
    return (
      <section className="first-screen relative overflow-hidden bg-night">
        <div className={cn("relative h-[44svh] lg:absolute lg:inset-y-0 lg:h-auto lg:w-[62%]", layout === "right" ? "lg:right-0" : "lg:left-0")}>
          {model}
          <MotionToggle className="absolute bottom-4 right-5 lg:hidden" />
        </div>
        <div aria-hidden className={cn("absolute inset-y-0 hidden w-1/2 lg:block", layout === "right" ? "left-0 bg-linear-to-r from-night from-45% to-transparent" : "right-0 bg-linear-to-l from-night from-45% to-transparent")} />
        <div className="shell pointer-events-none relative grid items-center lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-12">
          <div className={cn("pointer-events-auto pb-20 pt-6 lg:col-span-5 lg:py-3", layout === "left" && "lg:col-start-8")}>
            {children}
            <div className="mt-7">{list}</div>
          </div>
        </div>
        <MotionToggle className="absolute bottom-4 right-[clamp(1.25rem,4.5vw,5.5rem)] max-lg:hidden" />
      </section>
    );
  }
  return (
    <section className="first-screen relative flex flex-col overflow-hidden bg-night lg:h-svh">
      <div className="shell relative z-10 pt-6 lg:pt-[3svh]">{children}</div>
      <div className="relative min-h-[19rem] grow lg:absolute lg:inset-0 lg:min-h-0">{model}</div>
      <div className={cn("shell relative z-10 lg:mt-auto", layout === "bottom" ? "pb-20 lg:pb-[4.75rem]" : "hidden")}>{list}</div>
      <MotionToggle className="absolute bottom-4 right-[clamp(1.25rem,4.5vw,5.5rem)] z-10" />
    </section>
  );
}
