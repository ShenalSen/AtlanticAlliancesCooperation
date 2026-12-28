import { ChevronRight } from "lucide-react";
import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem]">
        {[{ label: "Home", href: "/" }, ...items].map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight aria-hidden className="size-4" />}
            {c.href ? <Link href={c.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:text-foam hover:underline">{c.label}</Link> : <span aria-current="page" className="text-foam">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
