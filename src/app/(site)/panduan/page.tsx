import type { Metadata } from "next";
import Link from "next/link";
import { Gambar, PageHead } from "@/components/site/blocks";
import { LeadForm } from "@/components/site/forms";
import { Reveal } from "@/components/site/motion";
import { getArtikel } from "@/lib/data";
import { fotoSkema } from "@/lib/foto";

export const metadata: Metadata = { title: "Panduan dan Regulasi Lingkungan" };

export default async function Page() {
  const artikel = await getArtikel();
  return (
    <>
      <PageHead title="Panduan dan regulasi" lead="Artikel praktis dan rangkuman aturan, lengkap dengan dasar hukum dan tanggal pembaruan." />
      <div className="wrap grid gap-12 pb-28 lg:grid-cols-[1.6fr_1fr]">
        <ul className="divide-y border-y">
          {artikel.map((a) => (
            <li key={a.slug}>
              <Reveal>
                <Link href={`/panduan/${a.slug}`} className="group flex flex-col gap-5 py-7 sm:flex-row">
                  {(a.gambar?.url || fotoSkema[a.skema]) && (
                    <Gambar f={{ src: a.gambar?.url ? `${a.gambar.url}?w=480&h=360&fit=crop&auto=format` : fotoSkema[a.skema].src, alt: "", sumber: "" }} className="h-44 rounded-2xl sm:h-32 sm:w-44 sm:shrink-0" />
                  )}
                  <div>
                  <span className="text-sm font-semibold text-forest">{a.kategori}</span>
                  <h2 className="mt-2 text-2xl font-medium group-hover:underline">{a.judul}</h2>
                  <p className="mt-2 text-muted-foreground">{a.ringkas}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <aside className="h-fit rounded-[2rem] border bg-card p-7 lg:sticky lg:top-24">
          <h2 className="text-2xl font-medium">Checklist audit lingkungan</h2>
          <p className="mt-2 mb-5 text-muted-foreground">Gratis, format CSV.</p>
          <LeadForm file="/unduhan/checklist-audit-lingkungan.csv" judul="Checklist audit lingkungan" />
        </aside>
      </div>
    </>
  );
}
