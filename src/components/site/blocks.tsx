import Link from "next/link";
import type { ReactNode } from "react";
import type { Skema } from "@/lib/data";
import { type Foto, fotoSkema } from "@/lib/foto";
import { nav, site } from "@/lib/site";

export const btn = {
  solid: "inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 font-semibold text-cream transition hover:brightness-125",
  clay: "inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-6 font-semibold text-ink transition hover:brightness-105",
  line: "inline-flex min-h-12 items-center justify-center rounded-full border border-current px-6 font-semibold transition hover:bg-ink/5",
};

export function PageHead({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <div className="wrap pt-36 pb-12">
      <h1 className="max-w-4xl text-4xl font-medium md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{lead}</p>
      {children}
    </div>
  );
}

/** Gambar statis dari public/foto (tanpa optimasi server, ringan untuk Workers). */
export function Gambar({ f, className = "", segera = false }: { f: Foto; className?: string; segera?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={f.src} alt={f.alt} width={1200} height={800} loading={segera ? "eager" : "lazy"} className={`w-full object-cover ${className}`} />
  );
}

/** Banner foto di bawah judul halaman. */
export function FotoBanner({ f }: { f: Foto }) {
  return (
    <figure className="wrap pb-12">
      <Gambar f={f} segera className="h-64 rounded-[2rem] md:h-[26rem]" />
      <figcaption className="mt-2 text-sm text-muted-foreground">Foto ilustrasi.</figcaption>
    </figure>
  );
}

export function SkemaCard({ s }: { s: Skema }) {
  return (
    <Link href={`/skema/${s.slug}`} className="group flex h-full flex-col rounded-3xl border bg-card p-7 text-ink transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {fotoSkema[s.slug] && <Gambar f={{ ...fotoSkema[s.slug], alt: "" }} className="mb-5 h-40 rounded-2xl [@media(max-height:740px)]:hidden" />}
      <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-forest">{s.bidang}</span>
      <span className="mt-6 text-4xl font-semibold tracking-tight text-forest">{s.kode}</span>
      <h3 className="mt-2 text-xl font-medium">{s.nama}</h3>
      <p className="mt-3 flex-1 text-muted-foreground">{s.ringkas}</p>
      <span className="mt-6 font-semibold underline decoration-clay decoration-2 underline-offset-4">Lihat skema</span>
    </Link>
  );
}

/** Kotak rekomendasi di tengah artikel (soft selling). */
export function InArticleBox({ s }: { s: Skema }) {
  return (
    <aside className="my-10 rounded-3xl border-l-4 border-clay bg-secondary p-7">
      <p className="text-lg font-medium">Perlu personel bersertifikat untuk {s.bidang.toLowerCase()}? Pelajari skema {s.kode} ({s.nama}).</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href={`/skema/${s.slug}`} className={btn.solid}>Lihat skema</Link>
        <Link href="/jadwal" className={btn.line}>Cek jadwal terdekat</Link>
      </div>
    </aside>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-cream">
      <div className="wrap grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          {/* Latar putih agar huruf biru tua tetap terbaca */}
          <div className="w-fit rounded-2xl bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo.svg" alt={site.name} width={815} height={212} loading="lazy" className="h-12 w-auto" />
          </div>
          <p className="mt-3 max-w-md text-cream/70">Penyedia pelatihan persiapan uji kompetensi bidang lingkungan. Uji kompetensi dan keputusan sertifikasi dilakukan oleh LSP berlisensi BNSP.</p>
        </div>
        <ul className="grid content-start gap-2">
          {nav.map((n) => <li key={n.href}><Link href={n.href} className="text-cream/80 hover:text-cream">{n.label}</Link></li>)}
        </ul>
        <ul className="grid content-start gap-2 text-cream/80">
          <li><Link href="/cek-kesiapan">Cek kesiapan</Link></li>
          <li><Link href="/kebijakan-privasi">Kebijakan privasi</Link></li>
          <li><Link href="/tentang#kontak">Kontak</Link></li>
        </ul>
      </div>
    </footer>
  );
}
