import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import * as bawaan from "./fallback";
import type { Artikel, Jadwal, Skema } from "./fallback";

export type { Artikel, Jadwal, Skema };
export type Mitra = { nama: string; lisensi?: string; logo?: string };

const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" }) : null;

// ISR: disegarkan per jam, atau seketika lewat /api/revalidate (tag "sanity").
async function ambil<T>(query: string, cadangan: T[]): Promise<T[]> {
  if (!client) return cadangan;
  const hasil = await client.fetch<T[]>(query, {}, { next: { revalidate: 3600, tags: ["sanity"] } });
  return hasil.length ? hasil : cadangan;
}

export function getSkema() {
  return ambil<Skema>(
    `*[_type == "skema" && defined(slug.current)] | order(urutan asc) {
      "slug": slug.current, kode, nama, bidang, ringkas, regulasi, latar,
      "peserta": coalesce(peserta, []), "materi": coalesce(materi, []), "syarat": coalesce(syarat, [])
    }`,
    bawaan.skema,
  );
}
export async function getSkemaBySlug(slug: string) {
  return (await getSkema()).find((s) => s.slug === slug);
}
export function getJadwal() {
  return ambil<Jadwal>(
    `*[_type == "jadwal" && defined(skema->slug.current)] | order(urutan asc) {
      "id": _id, "skema": skema->slug.current, periode, format, biaya, sisaKursi
    }`,
    bawaan.jadwal,
  );
}
const GAMBAR = `gambar{ "url": asset->url, alt, keterangan, "lebar": asset->metadata.dimensions.width, "tinggi": asset->metadata.dimensions.height }`;

export function getArtikel() {
  return ambil<Artikel>(
    `*[_type == "artikel" && defined(slug.current)] | order(diperbarui desc) {
      "slug": slug.current, judul, kategori, ringkas, diperbarui, dasar, ditinjau,
      markdown, seoJudul, deskripsiMeta, penulis, diterbitkan,
      "skema": skema->slug.current, ${GAMBAR}, "isi": coalesce(isi[]{h, p, ${GAMBAR}}, [])
    }`,
    bawaan.artikel,
  );
}
export function getMitra() {
  return ambil<Mitra>(`*[_type == "mitra"] | order(urutan asc) { nama, lisensi, "logo": logo.asset->url }`, []);
}

/** "2026-12-22" menjadi "22 Desember 2026". */
export function tanggalId(nilai: string) {
  const d = new Date(nilai);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(nilai) || Number.isNaN(d.getTime())) return nilai;
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(d);
}
