export const site = {
  name: "Training Jogja",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sertifikasilingkungan.my.id",
  // Format internasional tanpa "+". NEXT_PUBLIC_WA_NUMBER menimpa nomor bawaan.
  wa: (process.env.NEXT_PUBLIC_WA_NUMBER || "6285328883511").replace(/\D/g, ""),
};

export const nav = [
  { href: "/skema", label: "Skema" },
  { href: "/jadwal", label: "Jadwal & Biaya" },
  { href: "/perusahaan", label: "Untuk Perusahaan" },
  { href: "/panduan", label: "Panduan & Regulasi" },
  { href: "/tentang", label: "Tentang" },
];

/** Tanpa nomor, arahkan ke bagian kontak agar tidak membuka chat ke nomor asing. */
export function waLink(message: string) {
  return site.wa ? `https://wa.me/${site.wa}?text=${encodeURIComponent(message)}` : "/tentang#kontak";
}
