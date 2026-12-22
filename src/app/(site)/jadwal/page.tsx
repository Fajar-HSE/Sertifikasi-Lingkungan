import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/blocks";
import { DaftarDialog } from "@/components/site/forms";
import { Reveal } from "@/components/site/motion";
import { getJadwal, getSkema } from "@/lib/data";

export const metadata: Metadata = { title: "Jadwal dan Biaya Pelatihan" };

export default async function Page() {
  const [jadwal, skema] = await Promise.all([getJadwal(), getSkema()]);
  return (
    <>
      <PageHead title="Jadwal dan biaya" lead="Tanggal pelatihan segera diumumkan. Format di bawah masih sementara; konfirmasikan lewat WhatsApp." />
      <div className="wrap grid gap-5 pb-28 md:grid-cols-2">
        {jadwal.map((j, i) => {
          const s = skema.find((x) => x.slug === j.skema);
          if (!s) return null;
          return (
            <Reveal key={j.id} delay={(i % 2) * 0.1}>
              <article className="flex h-full flex-col rounded-3xl border bg-card p-7">
                <p className="font-medium text-muted-foreground">{j.periode}, {j.format}</p>
                <h2 className="mt-3 text-3xl font-semibold text-forest">{s.kode}</h2>
                <p className="mt-1 flex-1">{s.nama}</p>
                <p className="mt-5 text-lg font-medium">{j.biaya || "Biaya: minta penawaran"}</p>
                {typeof j.sisaKursi === "number" && <p className="text-sm font-semibold text-destructive">Sisa {j.sisaKursi} kursi</p>}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <DaftarDialog program={`${s.kode}, ${j.periode}`} />
                  <Link href={`/skema/${s.slug}`} className="font-semibold underline underline-offset-4">Detail skema</Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
