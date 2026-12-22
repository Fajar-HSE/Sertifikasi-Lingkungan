import type { Metadata } from "next";
import Link from "next/link";
import { btn, FotoBanner, PageHead } from "@/components/site/blocks";
import { DaftarDialog } from "@/components/site/forms";
import { Reveal } from "@/components/site/motion";
import { foto } from "@/lib/foto";

export const metadata: Metadata = { title: "In-house Training untuk Perusahaan" };

export default function Page() {
  return (
    <>
      <PageHead title="Pelatihan untuk tim Anda" lead="Untuk HRD dan bagian pengadaan yang perlu menyiapkan beberapa personel sekaligus.">
        <div className="mt-8 flex flex-wrap gap-3">
          <DaftarDialog program="In-house training" label="Minta penawaran" />
          <Link href="/skema" className={btn.line}>Pilih skema dan silabus</Link>
        </div>
      </PageHead>
      <FotoBanner f={foto.kelas} />
      <div className="wrap grid gap-5 pb-28 md:grid-cols-3">
        {[
          ["Kebutuhan dipetakan", "Kami cocokkan jabatan peserta dengan skema yang sesuai."],
          ["Jadwal disesuaikan", "Pelatihan di lokasi perusahaan atau daring, mengikuti giliran kerja."],
          ["Dokumen pengadaan", "Proposal, silabus, dan rincian biaya untuk persetujuan internal."],
        ].map(([t, p], i) => (
          <Reveal key={t} delay={i * 0.1}>
            <div className="h-full rounded-3xl border bg-card p-7">
              <h2 className="text-2xl font-medium">{t}</h2>
              <p className="mt-3 text-muted-foreground">{p}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
