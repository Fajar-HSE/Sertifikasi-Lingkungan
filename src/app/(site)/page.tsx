import Link from "next/link";
import { btn, Gambar, SkemaCard } from "@/components/site/blocks";
import { LeadForm } from "@/components/site/forms";
import { Parallax, Reveal } from "@/components/site/motion";
import { ScrollCraftRoot } from "@/components/site/scroll-craft";
import { getJadwal, getMitra, getSkema } from "@/lib/data";
import { foto } from "@/lib/foto";
import { mitraBawaan } from "@/lib/mitra";

const alur = [
  { t: "Konsultasi dan cek syarat", f: "alurKonsultasi" as const, p: "Cocokkan peran Anda dengan skema, lalu periksa dokumen yang diminta LSP." },
  { t: "Pelatihan persiapan", f: "alurPelatihan" as const, p: "Pembekalan materi sesuai unit kompetensi dan latihan menyusun bukti." },
  { t: "Pra-asesmen", f: "alurPortofolio" as const, p: "Periksa kelengkapan portofolio sebelum bertemu asesor." },
  { t: "Uji kompetensi oleh asesor LSP", f: "alurUji" as const, p: "Asesor menilai, LSP memutuskan kompeten atau belum kompeten." },
];

const cueAlur = ["0 0.3 0", "0.26 0.55", "0.51 0.8", "0.76"];

const lapis = "pointer-events-none absolute inset-x-0 w-full";

export default async function Home() {
  const [skema, jadwal, mitra] = await Promise.all([getSkema(), getJadwal(), getMitra()]);
  // Logo dari Sanity diperkecil lewat CDN-nya; logo bawaan sudah seukuran tampil
  const kartu = mitra.length ? mitra.map((m) => ({ ...m, logo: m.logo && `${m.logo}?h=200&auto=format` })) : mitraBawaan;

  return (
    <ScrollCraftRoot>
      {/* Hero berlapis: tiap bidang bergerak dengan laju berbeda */}
      <section data-sc-act="pin" data-sc-span="2.1">
        <div data-sc-stage className="sc-stage bg-[linear-gradient(#f6f4ee_30%,#f9dcb8_68%,#f3b884)]">
          <div data-sc-parallax="0.32" className="absolute top-[68%] right-[4%] md:top-[52%] md:right-[16%]" aria-hidden="true">
            <div className="size-24 rounded-full bg-clay md:size-36" />
          </div>
          <svg data-sc-parallax="0.14" className={`${lapis} bottom-[-6%] h-[46%]`} viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 440 250 330 420 340 640 90 668 108 694 80 722 112 752 98 980 330 1180 290 1440 400V500H0Z" fill="#7d9c8c" />
          </svg>
          <div data-sc-parallax="-0.34" className="relative z-10">
            <div className="wrap pt-28 text-center md:pt-32" data-sc-cue="0 0.92 0">
              <h1 className="mx-auto max-w-4xl text-[2.6rem] leading-[1.02] font-medium md:text-7xl">Kompeten menjaga lingkungan, dibuktikan lewat uji.</h1>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">Pelatihan persiapan sertifikasi BNSP bidang air, udara, dan limbah B3 dari Jogja.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/jadwal" className={btn.clay}>Cek jadwal pelatihan</Link>
                <Link href="/skema" className={btn.line}>Lihat skema</Link>
              </div>
            </div>
          </div>
          <svg data-sc-parallax="-0.06" className={`${lapis} bottom-[-12%] h-[40%]`} viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 190C160 90 320 110 480 190S800 240 960 150 1280 80 1440 170V400H0Z" fill="#3f735a" />
          </svg>
          <svg data-sc-parallax="-0.16" className={`${lapis} bottom-[-26%] z-20 h-[44%]`} viewBox="0 0 1440 440" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 110C220 40 380 170 620 150S1080 20 1440 120V440H0Z" fill="#0d4a33" />
            <path d="M0 250C300 180 520 300 800 250S1220 190 1440 260" fill="none" stroke="#a9d3d0" strokeWidth="14" opacity=".7" />
          </svg>
        </div>
      </section>

      <section className="relative z-10 overflow-hidden bg-forest py-28 text-cream">
        <Gambar f={{ ...foto.fasilitas, alt: "" }} className="absolute inset-0 h-full opacity-20" />
        <div className="wrap relative">
          <Reveal>
            <h2 className="max-w-3xl text-4xl font-medium md:text-5xl">Perusahaan dinilai dari kepatuhannya. Kepatuhan butuh orang yang kompeten.</h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              ["Air limbah", "Penanggung jawab pengendalian pencemaran air dan operator instalasi pengolahan.", "/skema/pppa"],
              ["Emisi udara", "Penanggung jawab pemantauan dan pengendalian emisi.", "/skema/pppu"],
              ["Limbah B3", "Personel penyimpanan, pencatatan, dan penyerahan limbah.", "/skema/plb3"],
            ].map(([t, p, href], i) => (
              <Reveal key={t} delay={i * 0.12}>
                <Link href={href} className="block border-t border-cream/30 pt-5">
                  <h3 className="text-2xl font-medium">{t}</h3>
                  <p className="mt-2 text-cream/75">{p}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section data-sc-act="pan" data-sc-span="2.6">
        <div data-sc-stage className="sc-stage flex items-center">
          <div data-sc-pan="0.04" className="w-max items-stretch gap-5 px-[max(1.25rem,calc((100vw-76rem)/2+2.5rem))] pt-20">
            <div className="flex w-[min(78vw,26rem)] shrink-0 flex-col justify-center">
              <h2 className="text-4xl font-medium md:text-5xl">Pilih skema sesuai tugas Anda.</h2>
              <p className="mt-4 text-muted-foreground">Gulir untuk melihat empat skema yang tersedia.</p>
            </div>
            {skema.map((s) => (
              <div key={s.slug} className="w-[min(78vw,23rem)] shrink-0">
                <SkemaCard s={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-sc-act="pin" data-sc-span="3.2">
        <div data-sc-stage className="sc-stage flex items-center bg-secondary">
          <div className="wrap grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-medium md:text-6xl">Alur dari daftar sampai uji.</h2>
              {/* Foto ditumpuk; tiap foto muncul bersama langkahnya */}
              <div className="mt-8 hidden md:grid">
                {alur.map((a, i) => (
                  <div key={a.t} className="[grid-area:1/1]" data-sc-cue={cueAlur[i]}>
                    <Gambar f={foto[a.f]} className="aspect-[3/2] max-h-[40svh] rounded-[2rem]" />
                  </div>
                ))}
              </div>
            </div>
            <ol className="relative min-h-[27rem] md:min-h-64">
              {alur.map((a, i) => (
                <li key={a.t} className="absolute inset-0" data-sc-cue={cueAlur[i]}>
                  <span className="text-8xl font-semibold text-clay">{i + 1}</span>
                  <h3 className="mt-3 text-3xl font-medium">{a.t}</h3>
                  <p className="mt-3 max-w-md text-lg text-muted-foreground">{a.p}</p>
                  <Gambar f={foto[a.f]} className="mt-5 h-40 rounded-2xl md:hidden" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Mitra LSP: logo dalam kolom paralax */}
      <section className="relative overflow-hidden bg-ink py-28 text-cream">
        <div className="pointer-events-none absolute inset-0 grid grid-cols-4" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <span key={i} className="border-r border-cream/10" />)}
        </div>
        <div className="wrap relative">
          <Reveal>
            <h2 className="max-w-2xl text-4xl font-medium md:text-6xl">Bermitra dengan beberapa LSP bidang lingkungan.</h2>
            <p className="mt-4 max-w-xl text-cream/70">Uji kompetensi dilaksanakan oleh LSP berlisensi BNSP.</p>
          </Reveal>
          <ul className="mt-16 grid grid-cols-3 gap-3 md:gap-4">
            {[50, -40, 90].map((speed, kolom) => (
              <li key={kolom}>
                <Parallax speed={speed} className="py-12">
                  <div className="grid gap-3 md:gap-4">
                    {kartu.filter((_, i) => i % 3 === kolom).map((m) => (
                      <div key={m.nama} className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl bg-white p-3 text-center text-ink md:p-6">
                        {m.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={m.logo} alt={m.nama} loading="lazy" className="min-h-0 w-full flex-1 object-contain" />
                        ) : (
                          <span className="text-sm font-medium">{m.nama}</span>
                        )}
                        {m.lisensi && <span className="text-xs text-muted-foreground">Lisensi {m.lisensi}</span>}
                      </div>
                    ))}
                  </div>
                </Parallax>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap grid gap-14 md:grid-cols-2">
          <Reveal>
            <h2 className="text-4xl font-medium">Jadwal terdekat</h2>
            <p className="mt-2 text-sm text-muted-foreground">Tanggal segera diumumkan. Tanyakan lewat WhatsApp.</p>
            <ul className="mt-6 divide-y border-y">
              {jadwal.slice(0, 3).map((j) => (
                <li key={j.id}>
                  <Link href={`/skema/${j.skema}`} className="flex items-center justify-between gap-4 py-5">
                    <span className="text-2xl font-semibold text-forest">{j.skema.toUpperCase()}</span>
                    <span className="text-muted-foreground">{j.periode}, {j.format}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/jadwal" className={`${btn.solid} mt-8`}>Semua jadwal</Link>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-[2rem] border bg-card p-7 md:p-9">
              <h2 className="text-3xl font-medium">Checklist audit lingkungan</h2>
              <p className="mt-2 mb-6 text-muted-foreground">Sembilan butir untuk memeriksa kesiapan sebelum audit. Gratis, format CSV.</p>
              <LeadForm file="/unduhan/checklist-audit-lingkungan.csv" judul="Checklist audit lingkungan" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[2.5rem] bg-clay px-7 py-16 text-center md:py-24">
              <h2 className="mx-auto max-w-2xl text-4xl font-medium md:text-6xl">Belum tahu skema yang cocok?</h2>
              <p className="mx-auto mt-4 max-w-lg text-lg">Jawab enam pertanyaan singkat untuk melihat kesiapan Anda.</p>
              <span data-sc-magnet="0.25" className="mt-8"><Link href="/cek-kesiapan" className={btn.solid}>Cek kesiapan</Link></span>
            </div>
          </Reveal>
        </div>
      </section>
    </ScrollCraftRoot>
  );
}
