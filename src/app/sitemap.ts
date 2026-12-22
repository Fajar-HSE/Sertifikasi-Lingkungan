import type { MetadataRoute } from "next";
import { getArtikel, getSkema } from "@/lib/data";
import { nav, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [skema, artikel] = await Promise.all([getSkema(), getArtikel()]);
  const lain = [
    "/", "/cek-kesiapan",
    ...nav.map((n) => n.href),
    ...skema.map((s) => `/skema/${s.slug}`),
  ].map((p) => ({ url: `${site.url}${p}` }));
  return [...lain, ...artikel.map((a) => ({ url: `${site.url}/panduan/${a.slug}`, lastModified: a.diperbarui }))];
}
