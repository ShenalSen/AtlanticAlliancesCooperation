"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { Model } from "@/components/models/model";
import { drawProduct } from "@/components/models/products";
import { Button } from "@/components/ui/button";
import { products, productsPage } from "@/content/products";
import { useMotionPaused } from "@/lib/motion-preference";
import { cn } from "@/lib/utils";
import { MotionToggle } from "./motion-toggle";

const EACH = 3000;
/** A visitor who followed a link to one product gets longer with it. */
const NAMED = 9000;

/** The product named in the address, such as /products#floral-foam. */
function useNamedProduct() {
  const hash = useSyncExternalStore(
    (changed) => {
      window.addEventListener("hashchange", changed);
      return () => window.removeEventListener("hashchange", changed);
    },
    () => location.hash.slice(1),
    () => "",
  );
  return products.findIndex((p) => p.id === hash);
}

/**
 * Top of the products page. The products take turns, a few seconds each, and wait while the visitor points at
 * the list or the card or moves through them with the keyboard. Small screens show no list, only the turning products.
 */
export function ProductShowcase({ children }: { children: ReactNode }) {
  const named = useNamedProduct();
  const [picked, setActive] = useState<number | null>(null);
  const active = picked ?? Math.max(named, 0);
  const chosen = products[active];
  const [held, setHeld] = useState(false);
  const paused = useMotionPaused();
  const running = !useReducedMotion() && !paused && !held;
  const wait = picked === null && named >= 0 ? NAMED : EACH;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % products.length), wait);
    return () => clearTimeout(timer);
  }, [running, active, wait]);
  const hold = {
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: (e: FocusEvent) => e.target.matches(":focus-visible") && setHeld(true),
    onBlur: () => setHeld(false),
  };
  return (
    <section className="first-screen relative overflow-hidden bg-night">
      {/* Links to one product land at the top of the page. */}
      {products.map((p) => <span key={p.id} id={p.id} className="absolute top-0" />)}
      <div className="shell grid gap-x-12 gap-y-6 pb-24 pt-6 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[1.02fr_1fr] lg:items-center lg:py-6">
        <div>
          {children}
          <ul {...hold} className="glass mt-6 hidden grid-cols-2 rounded-3xl p-2 lg:grid">
            {products.map((p, i) => (
              <li key={p.id} className="flex">
                <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={cn("min-h-12 w-full rounded-2xl px-4 py-2 text-left font-head text-[0.9375rem] font-semibold leading-snug text-foam transition-colors", i === active ? "glass-lit" : "hover:bg-foam/8")}>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative max-lg:order-first lg:h-full lg:min-h-[26rem]">
          <div className="relative h-[36svh] sm:h-[50svh] lg:absolute lg:inset-0 lg:h-auto">
            <Model draw={drawProduct} label={`${productsPage.model} Now showing: ${chosen.name}.`} stages={{ count: products.length, seconds: 1, active, onChange: setActive, hold: true }} className="absolute inset-0" />
            <MotionToggle className="absolute right-0 top-2" />
          </div>
          <div {...hold} aria-live={running ? "off" : "polite"} className="glass flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl p-5 lg:absolute lg:inset-x-0 lg:bottom-4">
            {/* Room for two lines on phones, so that the page does not jump between short and long names. */}
            <div className="max-sm:min-h-[5.25rem]">
              <p className="font-head text-lg font-semibold text-foam">{chosen.name}</p>
              <p className="text-foam/85">{chosen.group}</p>
            </div>
            <Button asChild><Link href={`/contact?product=${chosen.id}`}>Ask about this product<ArrowRight aria-hidden /></Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
