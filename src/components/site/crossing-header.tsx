"use client";

import { useState } from "react";
import { Model } from "@/components/models/model";
import { drawCrossing } from "@/components/models/crossing";
import { freight } from "@/content/freight";
import { cn } from "@/lib/utils";
import { MotionToggle } from "./motion-toggle";

/** Top of the freight page: the reader chooses sea or air and the drawing follows. */
export function CrossingHeader({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState(0);
  return (
    <section className="first-screen relative flex flex-col overflow-hidden bg-night lg:h-svh lg:min-h-0">
      <div className="shell relative z-10 grid gap-x-16 gap-y-7 pt-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:pt-[3svh]">
        {children}
        <div role="group" aria-label="Choose how the goods travel" className="grid gap-3 sm:grid-cols-2">
          {freight.modes.map((m, i) => (
            <button
              key={m.name}
              type="button"
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
              className={cn("glass rounded-2xl p-4 text-left transition-colors", mode === i ? "glass-lit text-foam" : "hover:border-foam/40")}
            >
              <span className="block font-head text-base font-semibold text-foam">{m.name}</span>
              <span className="mt-1 block leading-snug">{m.text}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="relative min-h-[22rem] grow">
        <Model draw={drawCrossing} label={freight.model} stages={{ count: 2, seconds: 11, active: mode, onChange: setMode }} className="absolute inset-0" />
        <MotionToggle className="absolute bottom-4 right-[clamp(1.25rem,4.5vw,5.5rem)]" />
      </div>
    </section>
  );
}
