import type { Metadata } from "next";
import { PageHead } from "@/components/site/blocks";

export const metadata: Metadata = { title: "Kebijakan Privasi" };

export default function Page() {
  return (
    <>
      <PageHead title="Kebijakan privasi" lead="Naskah awal. Tinjau bersama penasihat hukum sebelum situs diterbitkan." />
      <div className="wrap pb-28">
        <div className="max-w-2xl space-y-6 text-lg">
          {[
            ["Data yang dikumpulkan", "Nama, nomor WhatsApp, dan email bila Anda mengisinya pada formulir unduhan."],
            ["Kegunaan", "Menghubungi Anda terkait berkas yang diunduh dan informasi pelatihan."],
            ["Dasar pemrosesan", "Persetujuan Anda, sesuai Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi."],
            ["Hak Anda", "Anda dapat meminta akses, perbaikan, penghapusan data, atau menarik persetujuan melalui kontak kami."],
            ["Masa simpan", "Belum ditetapkan oleh pengelola."],
          ].map(([h, p]) => (
            <section key={h}><h2 className="text-2xl font-medium">{h}</h2><p className="mt-1">{p}</p></section>
          ))}
        </div>
      </div>
    </>
  );
}
