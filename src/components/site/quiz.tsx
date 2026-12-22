"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { btn } from "./blocks";

const tanya = [
  "Saya sudah ditugaskan atau pernah menangani bidang ini di tempat kerja.",
  "Saya bisa menjelaskan sumber pencemar atau limbah utama di tempat kerja saya.",
  "Saya mengetahui peraturan yang menjadi dasar tugas tersebut.",
  "Saya pernah menyusun atau membaca laporan pemantauan.",
  "Saya punya dokumen bukti kerja untuk portofolio.",
  "Ijazah, CV, dan identitas saya siap diserahkan.",
];

export function Quiz() {
  const [jawab, setJawab] = useState<boolean[]>([]);
  const i = jawab.length;
  const skor = jawab.filter(Boolean).length;
  const hasil =
    skor >= 5 ? "Bekal awal Anda kuat. Cek persyaratan skema, lalu pilih jadwal." :
    skor >= 3 ? "Sebagian siap. Ikuti kelas persiapan dan lengkapi dokumen yang belum ada." :
    "Mulai dari panduan dasar dan konsultasikan dulu persyaratan pesertanya.";

  return (
    <div className="rounded-3xl border bg-card p-7 md:p-10">
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div className="h-full bg-clay" animate={{ width: `${(i / tanya.length) * 100}%` }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="mt-8 min-h-56" aria-live="polite">
          {i < tanya.length ? (
            <>
              <p className="text-2xl font-medium">{tanya[i]}</p>
              <div className="mt-8 flex gap-3">
                <button type="button" className={btn.solid} onClick={() => setJawab([...jawab, true])}>Ya</button>
                <button type="button" className={btn.line} onClick={() => setJawab([...jawab, false])}>Belum</button>
              </div>
            </>
          ) : (
            <>
              <p className="text-5xl font-semibold text-forest">{skor} dari {tanya.length}</p>
              <p className="mt-4 text-lg">{hasil}</p>
              <p className="mt-2 text-sm text-muted-foreground">Ini alat bantu persiapan, bukan prediksi hasil uji kompetensi.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/jadwal" className={btn.clay}>Lihat jadwal</Link>
                <button type="button" className={btn.line} onClick={() => setJawab([])}>Ulangi</button>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
