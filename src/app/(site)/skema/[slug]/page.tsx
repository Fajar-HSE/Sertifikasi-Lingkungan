import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { btn, FotoBanner, PageHead } from "@/components/site/blocks";
import { DaftarDialog } from "@/components/site/forms";
import { Reveal } from "@/components/site/motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getJadwal, getSkema, getSkemaBySlug } from "@/lib/data";
import { fotoSkema } from "@/lib/foto";

export async function generateStaticParams() {
  return (await getSkema()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/skema/[slug]">): Promise<Metadata> {
  const s = await getSkemaBySlug((await params).slug);
  if (!s) return {};
  return { title: `Pelatihan ${s.kode}: ${s.nama}`, description: s.ringkas, alternates: { canonical: `/skema/${s.slug}` } };
}

const faq = [
  ["Apakah pelatihan menjamin lulus?", "Tidak. Keputusan kompeten ada pada LSP berdasarkan penilaian asesor."],
  ["Bagaimana jika hasilnya belum kompeten?", "Ketentuan uji ulang mengikuti LSP pelaksana. Tanyakan sebelum mendaftar."],
  ["Berapa lama sertifikat berlaku?", "Umumnya tiga tahun. Pastikan pada skema dan LSP yang dipilih."],
  ["Apakah biaya uji sudah termasuk?", "Rincian biaya pelatihan dan uji kompetensi dicantumkan pada penawaran resmi."],
];

export default async function Page({ params }: PageProps<"/skema/[slug]">) {
  const s = await getSkemaBySlug((await params).slug);
  if (!s) notFound();
  const jadwal = (await getJadwal()).filter((j) => j.skema === s.slug);

  const aksi = (
    <div className="flex flex-wrap gap-3">
      <DaftarDialog program={`${s.kode} (${s.nama})`} />
      <Link href={`/skema/${s.slug}/silabus`} className={btn.line}>Unduh Proposal / Silabus PDF</Link>
    </div>
  );

  return (
    <>
      <PageHead title={`${s.nama} (${s.kode})`} lead={s.latar}>
        <p className="mt-4 font-medium text-forest">Dasar hukum: {s.regulasi}</p>
        <div className="mt-8">{aksi}</div>
      </PageHead>
      {fotoSkema[s.slug] && <FotoBanner f={fotoSkema[s.slug]} />}

      <div className="wrap grid gap-16 pb-28">
        <Reveal>
          <h2 className="text-3xl font-medium">Siapa yang perlu ikut</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {s.peserta.map((p) => <li key={p} className="rounded-full bg-secondary px-5 py-2.5 font-medium">{p}</li>)}
          </ul>
        </Reveal>

        <Reveal>
          <h2 className="mb-5 text-3xl font-medium">Materi, syarat, dan alur</h2>
          <Tabs defaultValue="materi">
            <TabsList>
              <TabsTrigger value="materi">Unit kompetensi</TabsTrigger>
              <TabsTrigger value="syarat">Persyaratan</TabsTrigger>
              <TabsTrigger value="alur">Alur uji</TabsTrigger>
            </TabsList>
            <TabsContent value="materi" className="rounded-3xl border bg-card p-7">
              <ul className="list-disc space-y-2 pl-5">{s.materi.map((m) => <li key={m}>{m}</li>)}</ul>
              <p className="mt-5 text-sm text-muted-foreground">Garis besar materi. Kode dan judul unit SKKNI mengikuti skema LSP pelaksana.</p>
            </TabsContent>
            <TabsContent value="syarat" className="rounded-3xl border bg-card p-7">
              <ul className="list-disc space-y-2 pl-5">{s.syarat.map((m) => <li key={m}>{m}</li>)}</ul>
            </TabsContent>
            <TabsContent value="alur" className="rounded-3xl border bg-card p-7">
              <ol className="list-decimal space-y-2 pl-5">
                <li>Pendaftaran dan pemeriksaan berkas</li>
                <li>Pelatihan persiapan</li>
                <li>Pra-asesmen</li>
                <li>Uji kompetensi bersama asesor LSP</li>
              </ol>
            </TabsContent>
          </Tabs>
        </Reveal>

        <Reveal>
          <h2 className="text-3xl font-medium">Jadwal dan biaya</h2>
          <ul className="mt-5 divide-y border-y">
            {jadwal.map((j) => (
              <li key={j.id} className="flex flex-wrap justify-between gap-3 py-4">
                <span>{j.periode}, {j.format}</span>
                <span className="font-medium">{j.biaya || "Minta penawaran"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted-foreground">Tanggal dan format bersifat sementara. Tanyakan lewat WhatsApp.</p>
        </Reveal>

        <Reveal>
          <h2 className="text-3xl font-medium">Pertanyaan umum</h2>
          <Accordion className="mt-4">
            {faq.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-base">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        {aksi}
      </div>
    </>
  );
}
