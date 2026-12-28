import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";

/** Breadcrumb, main heading and first sentence of an inner page. */
export function PageTitle({ crumbs, title, lede, className }: { crumbs: { label: string; href?: string }[]; title: string; lede: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <Breadcrumbs items={crumbs} />
      <h1 className="display-page mt-3 max-w-[18ch]">{title}</h1>
      <p className="lede mt-4 max-w-[36rem]">{lede}</p>
    </div>
  );
}
