"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { portfolio } from "@/content/home";
import { photos } from "@/content/images";
import { cn } from "@/lib/utils";

const looks = [
  { photo: photos.portCranes, position: "70% 50%", side: "lg:left-0" },
  { photo: photos.lorryRoad, position: "40% 50%", side: "lg:left-1/2 lg:-translate-x-1/2" },
  { photo: photos.supplierFloor, position: "58% 50%", side: "lg:left-auto lg:right-0" },
];

/** Three photo panels. On wide screens one is open, and pointing at or tabbing to another opens that one instead. */
export function ServicePanels() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="@container shell mt-8 flex grow flex-col gap-4 lg:mt-10 lg:min-h-[21rem] lg:flex-row">
      {portfolio.items.map((p, i) => {
        const { photo, position, side } = looks[i];
        const on = i === open;
        return (
          <li
            key={p.title}
            onPointerEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            className={cn("relative min-h-[23rem] min-w-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none lg:min-h-0 lg:basis-0", on ? "lg:grow-[1.9]" : "lg:grow")}
          >
            <Link href={p.href} className="group absolute inset-0 flex items-end overflow-hidden rounded-3xl p-3 lg:p-4">
              {/*
                Always as wide as the open panel, so that opening uncovers the photo. Resizing it on every frame made it
                shiver. It is taller than the panel and moved up, so that the glass does not cover the subject.
              */}
              <div className={cn("absolute inset-x-0 -top-[26%] bottom-0 lg:w-[calc((100cqw-2rem)*0.4875)]", side)}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 130vw"
                  quality={82}
                  className="object-cover"
                  style={{ objectPosition: position }}
                />
              </div>
              {/* A light see-through blue ties the photos to the palette and leaves their own colours visible. */}
              <span aria-hidden className="absolute inset-0 bg-line/30" />
              <span aria-hidden className={cn("absolute inset-0 bg-night/45 opacity-0 transition-opacity duration-500", !on && "lg:opacity-100")} />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-night/75 to-transparent to-55%" />
              <div className={cn("glass relative w-full rounded-2xl p-5 transition-colors duration-500 lg:p-6", on && "lg:border-foam/40")}>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="display-3">{p.title}</h3>
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-500", on ? "border-blue bg-blue text-night" : "border-foam/30 text-foam max-lg:border-blue max-lg:bg-blue max-lg:text-night")}>
                    <ArrowRight aria-hidden className="size-4.5" />
                  </span>
                </div>
                <span className={cn("grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none", !on && "lg:grid-rows-[0fr] lg:opacity-0", on && "lg:grid-rows-[1fr]")}>
                  <span className="block min-h-0 overflow-hidden">
                    <span className="block max-w-[34rem] pt-2.5 text-foam lg:w-[min(34rem,34vw)] lg:max-w-none">{p.text}</span>
                    <span className="mt-2 block font-semibold text-blue-text">{p.action}</span>
                  </span>
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
