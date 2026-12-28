"use client";

import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationMenu } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { servicePages } from "@/content/services";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const linkClass = "inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-4.5 text-base font-medium text-foam transition-colors hover:bg-foam/10 data-[state=open]:bg-foam/10";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const active = "glass-lit";

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-20 print:static">
      <div className="mx-auto max-w-[130rem] px-[clamp(0.75rem,3vw,4rem)] pt-3">
      {/* The glass is a separate layer, so that the menu below it can have its own blur. */}
      <div className="pointer-events-auto relative flex h-16 items-center justify-between gap-6 px-4 lg:pl-6 lg:pr-2.5">
        <div aria-hidden className="glass absolute inset-0 -z-10 rounded-full before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-night/45" />
        <Link href="/" className="rounded-panel"><Logo /><span className="sr-only">, home</span></Link>

        <NavigationMenu.Root aria-label="Main" className="relative hidden lg:block" delayDuration={120}>
          <NavigationMenu.List className="flex items-center gap-1">
            <NavigationMenu.Item>
              <NavigationMenu.Trigger className={cn(linkClass, "group", isActive("/services") && active)}>
                Services
                <ChevronDown aria-hidden className="size-4 transition-transform group-data-[state=open]:rotate-180" />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="absolute right-0 top-full w-[42rem] pt-4">
                <div className="glass rounded-2xl p-2">
                  <ul className="grid grid-cols-2">
                    {servicePages.map((s) => (
                      <li key={s.slug}>
                        <NavigationMenu.Link asChild active={pathname === s.href}>
                          <Link href={s.href} className="block h-full rounded-xl p-4 transition-colors hover:bg-foam/10 focus-visible:-outline-offset-3">
                            <span className="block font-head text-base font-semibold text-foam">{s.name}</span>
                            <span className="mt-1 block text-[0.9375rem] leading-snug text-foam/85">{s.covers.join(", ")}</span>
                          </Link>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                  <NavigationMenu.Link asChild active={pathname === "/services"}>
                    <Link href="/services" className="mt-1 block rounded-xl p-4 font-semibold text-blue-text hover:bg-foam/10 focus-visible:-outline-offset-3">View all services</Link>
                  </NavigationMenu.Link>
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            {mainNav.slice(1).map((item) => (
              <NavigationMenu.Item key={item.href}>
                <NavigationMenu.Link asChild active={isActive(item.href)}>
                  <Link href={item.href} className={cn(linkClass, isActive(item.href) && active)}>{item.label}</Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            ))}
            <NavigationMenu.Item className="ml-3">
              <NavigationMenu.Link asChild active={isActive("/contact")}>
                <Button asChild><Link href="/contact">Contact Us</Link></Button>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger data-needs-js className="-mr-1 inline-flex size-12 items-center justify-center text-foam lg:hidden" aria-label="Open menu">
            <Menu aria-hidden className="size-6" />
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="shell flex h-20 shrink-0 items-center"><Logo /></div>
            <nav aria-label="Main" className="shell flex grow flex-col pb-8 pt-4">
              <ul className="divide-y divide-line border-y border-line">
                {[{ label: "Home", href: "/" }, ...mainNav].map((item) => (
                  <li key={item.href} className="py-1">
                    <Link href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className="display-3 flex min-h-13 items-center font-head text-foam aria-[current]:text-blue-text">
                      {item.label}
                    </Link>
                    {item.href === "/services" && (
                      <ul className="mb-3">
                        {servicePages.map((s) => (
                          <li key={s.slug}>
                            <Link href={s.href} onClick={() => setOpen(false)} aria-current={pathname === s.href ? "page" : undefined} className="flex min-h-11 items-center text-mist aria-[current]:text-blue-text">
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8"><Link href="/contact" onClick={() => setOpen(false)}>Contact Us</Link></Button>
              <a href={site.phone.href} className="mt-4 inline-flex min-h-11 items-center justify-center text-foam">{site.phone.display}</a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      </div>
    </header>
  );
}
