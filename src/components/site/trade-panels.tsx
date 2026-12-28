"use client";

import { ArrowDownLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, PointerEvent } from "react";
import { photos } from "@/content/images";
import { sourcing } from "@/content/pages";

const looks = [
  { icon: ArrowDownLeft, photo: photos.shipLoaded, position: "45% 50%", way: -1, tone: "text-blue-text", side: "lg:left-0" },
  { icon: ArrowUpRight, photo: photos.aircraftClimbing, position: "36% 45%", way: 1, tone: "text-teal-text", side: "lg:right-0 lg:left-auto" },
];

/** Moves the bright spot on the glass to the pointer. */
function shine(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const glass = e.currentTarget.querySelector<HTMLElement>(".trade-glass");
  if (!glass) return;
  const r = glass.getBoundingClientRect();
  glass.style.setProperty("--mx", `${e.clientX - r.left}px`);
  glass.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Red pushes the picture sideways and green up or down. The middle is neutral grey, so only the rim bends. */
const bend = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="none"><defs><linearGradient id="r"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11"/></filter></defs><path fill="#000" d="M0 0h400v300H0z"/><path fill="url(#r)" d="M0 0h400v300H0z"/><path fill="url(#g)" style="mix-blend-mode:screen" d="M0 0h400v300H0z"/><rect x="20" y="20" width="360" height="260" rx="26" fill="#808000" filter="url(#b)"/></svg>`,
)}`;

export function TradePanels() {
  return (
    <section className="@container flex flex-col bg-night lg:h-[88svh] lg:min-h-[36rem] lg:flex-row">
      <h2 className="sr-only">{sourcing.trade.title}</h2>
      <svg aria-hidden className="absolute size-0">
        <filter id="liquid-bend" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feImage href={bend} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="0.16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {sourcing.trade.items.map((d, i) => {
        const { icon: Icon, photo, position, way, tone, side } = looks[i];
        return (
          <article key={d.title} onPointerMove={shine} className="trade-panel relative flex min-h-[34rem] min-w-0 items-end overflow-hidden p-[clamp(0.75rem,2.2vw,2.5rem)] pt-56 lg:min-h-0">
            {/*
              Always as wide as the open panel and fixed to the outer edge, so that opening a panel uncovers the photo.
              Resizing it on every frame made it shiver. It is taller than the panel and moved up, so that the glass does
              not hide the ship or the aircraft.
            */}
            <div className={`absolute inset-x-0 -top-[24%] bottom-0 lg:w-[57.5cqw] ${side}`}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 75vw, 150vw" quality={82} className="object-cover" style={{ objectPosition: position }} />
            </div>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night/70 to-transparent to-60%" />
            <div aria-hidden className="trade-shade absolute inset-0 bg-night/45" />
            {/* The same width whether its panel is open or not, for the same reason. */}
            <div className={`trade-glass liquid relative w-full rounded-[2rem] p-6 lg:absolute lg:bottom-[clamp(0.75rem,2.2vw,2.5rem)] lg:w-[min(40rem,calc(42.5cqw-2*clamp(0.75rem,2.2vw,2.5rem)))] lg:p-8 ${i ? "lg:right-[clamp(0.75rem,2.2vw,2.5rem)]" : "lg:left-[clamp(0.75rem,2.2vw,2.5rem)]"}`}>
              <div className="flex items-center gap-5">
                <span className="glass-lit grid size-16 shrink-0 place-items-center overflow-hidden rounded-full lg:size-20">
                  <Icon aria-hidden strokeWidth={1.8} className={`trade-arrow size-8 lg:size-10 ${tone}`} style={{ "--way": way } as CSSProperties} />
                </span>
                <h3 className="display-2">{d.title}</h3>
              </div>
              <p className="lede mt-5 max-w-[34rem] text-foam">{d.text}</p>
              <Link href={d.href} className={`mt-3 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline ${tone}`}>
                {d.action}<ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}
