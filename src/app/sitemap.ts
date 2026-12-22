import type { MetadataRoute } from "next";
import { getArtikel, getSkema } from "@/lib/data";
import { nav, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [skema, artikel] = await Promise.all([getSkema(), getArtikel()]);
  return [
    "/", "/cek-kesiapan",
    ...nav.map((n) => n.href),
    ...skema.map((s) => `/skema/${s.slug}`),
    ...artikel.map((a) => `/panduan/${a.slug}`),
  ].map((p) => ({ url: `${site.url}${p}` }));
}
