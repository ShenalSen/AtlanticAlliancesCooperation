"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Model } from "@/components/models/model";
import { drawProduct } from "@/components/models/products";
import { Button } from "@/components/ui/button";
import { products, productsPage } from "@/content/products";
import { cn } from "@/lib/utils";
import { MotionToggle } from "./motion-toggle";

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

/** Top of the products page: choose a product and its line model turns beside the list. */
export function ProductShowcase({ children }: { children: ReactNode }) {
  const named = useNamedProduct();
  const [picked, setActive] = useState<number | null>(null);
  const active = picked ?? Math.max(named, 0);
  const chosen = products[active];
  return (
    <section className="first-screen relative overflow-hidden bg-night">
      {/* Links to one product land at the top of the page. */}
      {products.map((p) => <span key={p.id} id={p.id} className="absolute top-0" />)}
      <div className="shell grid gap-x-12 gap-y-6 pb-24 pt-6 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[1.02fr_1fr] lg:items-center lg:py-6">
        <div>
          {children}
          <ul className="glass mt-6 grid rounded-3xl p-2 sm:grid-cols-2">
            {products.map((p, i) => (
              <li key={p.id} className="flex">
                <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={cn("min-h-12 w-full rounded-2xl px-4 py-2 text-left font-head text-[0.9375rem] font-semibold leading-snug text-foam transition-colors", i === active ? "glass-lit" : "hover:bg-foam/8")}>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative max-lg:order-first max-lg:h-[42svh] lg:h-full lg:min-h-[26rem]">
          <Model draw={drawProduct} label={`${productsPage.model} Now showing: ${chosen.name}.`} stages={{ count: products.length, seconds: 1, active, onChange: setActive, hold: true }} className="absolute inset-0" />
          <MotionToggle className="absolute right-0 top-2" />
          <div aria-live="polite" className="glass absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl p-5 max-lg:hidden">
            <div>
              <p className="font-head text-lg font-semibold text-foam">{chosen.name}</p>
              <p className="text-foam/85">{chosen.group}</p>
            </div>
            <Button asChild><Link href={`/contact?product=${chosen.id}`}>Ask about this product<ArrowRight aria-hidden /></Link></Button>
          </div>
        </div>
        <Button asChild className="lg:hidden"><Link href={`/contact?product=${chosen.id}`}>Ask about this product<ArrowRight aria-hidden /></Link></Button>
      </div>
    </section>
  );
}
