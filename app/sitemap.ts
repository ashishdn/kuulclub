import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/pricing/", "/faq/", "/contact/", "/blog/", ...Object.keys(pages).map((s) => `/${s}/`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), priority: p === "/" ? 1 : 0.7 }));
}
