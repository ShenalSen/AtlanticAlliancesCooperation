import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";

export function LegalPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <article className="shell grid gap-x-16 gap-y-10 pb-24 pt-32 lg:grid-cols-[1fr_2fr] lg:pt-36">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="display-page mt-3">{title}</h1>
        {updated && <p className="mt-3">Last updated: {updated}</p>}
      </div>
      <div className="prose-legal max-w-[46rem]">{children}</div>
    </article>
  );
}
