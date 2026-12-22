import type { Metadata } from "next";
import { FotoBanner, PageHead } from "@/components/site/blocks";
import { Reveal } from "@/components/site/motion";
import { foto } from "@/lib/foto";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Tentang dan Kontak" };

export default function Page() {
  return (
    <>
      <PageHead title="Tentang Training Jogja" lead="Penyedia pelatihan persiapan uji kompetensi bidang lingkungan. Kami melatih. LSP berlisensi BNSP yang menguji dan memutuskan." />
      <FotoBanner f={foto.lanskap} />
      <div className="wrap grid gap-5 pb-28 md:grid-cols-2">
        {[
          ["Legalitas", "Nama badan usaha, NIB, dan izin pelatihan belum diisi."],
          ["Mitra LSP", "Nama LSP, nomor lisensi, dan skema yang dilayani belum diisi."],
          ["Instruktur", "Profil instruktur belum diisi."],
          ["Dokumentasi", "Foto kegiatan dan daftar klien ditampilkan setelah ada izin."],
        ].map(([t, p]) => (
          <Reveal key={t}>
            <div className="h-full rounded-3xl border border-dashed bg-card p-7">
              <h2 className="text-2xl font-medium">{t}</h2>
              <p className="mt-2 text-muted-foreground">{p}</p>
            </div>
          </Reveal>
        ))}
        <section id="kontak" className="rounded-3xl bg-forest p-8 text-cream md:col-span-2">
          <h2 className="text-3xl font-medium">Kontak</h2>
          <p className="mt-2">{site.wa ? `WhatsApp: +${site.wa}` : "Nomor WhatsApp belum diisi oleh pengelola."}</p>
        </section>
      </div>
    </>
  );
}
