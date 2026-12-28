import type { MetadataRoute } from "next";
import { servicePages } from "@/content/services";
import { legalNav, mainNav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...mainNav.map((n) => n.href), ...servicePages.map((s) => s.href), "/contact", ...legalNav.map((n) => n.href)].map((p) => ({ url: `${site.url}${p}` }));
}
