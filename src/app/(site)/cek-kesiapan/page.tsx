import type { Metadata } from "next";
import { PageHead } from "@/components/site/blocks";
import { Quiz } from "@/components/site/quiz";

export const metadata: Metadata = { title: "Cek Kesiapan Uji Kompetensi" };

export default function Page() {
  return (
    <>
      <PageHead title="Seberapa siap Anda?" lead="Enam pertanyaan singkat. Hasilnya langsung tampil, tanpa mengisi data." />
      <div className="wrap max-w-3xl pb-28"><Quiz /></div>
    </>
  );
}
