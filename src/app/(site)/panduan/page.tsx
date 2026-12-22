import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/blocks";
import { LeadForm } from "@/components/site/forms";
import { Reveal } from "@/components/site/motion";
import { getArtikel } from "@/lib/data";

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
                <Link href={`/panduan/${a.slug}`} className="group block py-7">
                  <span className="text-sm font-semibold text-forest">{a.kategori}</span>
                  <h2 className="mt-2 text-2xl font-medium group-hover:underline">{a.judul}</h2>
                  <p className="mt-2 text-muted-foreground">{a.ringkas}</p>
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
