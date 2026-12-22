import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/site/forms";
import { getSkema, getSkemaBySlug } from "@/lib/data";

export const metadata: Metadata = { title: "Proposal dan Silabus", robots: { index: false } };

export async function generateStaticParams() {
  return (await getSkema()).map((s) => ({ slug: s.slug }));
}

export default async function Page({ params }: PageProps<"/skema/[slug]/silabus">) {
  const s = await getSkemaBySlug((await params).slug);
  if (!s) notFound();
  return (
    <article className="wrap max-w-3xl pt-32 pb-24 print:pt-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo.svg" alt="Training Jogja" width={815} height={212} className="h-14 w-auto" />
      <h1 className="mt-2 text-4xl font-medium">Proposal dan silabus pelatihan {s.kode}</h1>
      <p className="mt-3 text-lg">{s.nama}</p>
      {[
        ["Latar belakang", [s.latar, `Dasar hukum: ${s.regulasi}.`]],
        ["Sasaran peserta", s.peserta],
        ["Garis besar materi", s.materi],
        ["Persyaratan", s.syarat],
        ["Alur", ["Pemeriksaan berkas", "Pelatihan persiapan", "Pra-asesmen", "Uji kompetensi oleh asesor LSP berlisensi BNSP"]],
        ["Biaya dan jadwal", ["Disampaikan dalam penawaran resmi."]],
      ].map(([judul, butir]) => (
        <section key={judul as string} className="mt-8">
          <h2 className="text-xl font-medium">{judul}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">{(butir as string[]).map((b) => <li key={b}>{b}</li>)}</ul>
        </section>
      ))}
      <div className="mt-10"><PrintButton /></div>
    </article>
  );
}
