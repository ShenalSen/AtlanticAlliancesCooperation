import type { Metadata } from "next";
import { site } from "@/content/site";

type Input = { title: string; description: string; path: string; absoluteTitle?: boolean };

/** Unique title, description, canonical and share data for one page. */
export function pageMetadata({ title, description, path, absoluteTitle }: Input): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_GB", siteName: site.name, title: fullTitle, description, url: path, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image"] },
  };
}
