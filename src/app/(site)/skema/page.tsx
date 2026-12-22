import type { Metadata } from "next";
import { PageHead, SkemaCard } from "@/components/site/blocks";
import { Reveal } from "@/components/site/motion";
import { getSkema } from "@/lib/data";

export const metadata: Metadata = { title: "Skema Sertifikasi Lingkungan", description: "Skema PPPA, POPAL, PPPU, dan pengelolaan limbah B3 beserta persyaratannya." };

export default async function Page() {
  const skema = await getSkema();
  const bidang = [...new Set(skema.map((s) => s.bidang))];
  return (
    <>
      <PageHead title="Skema sertifikasi" lead="Dikelompokkan menurut bidang kerja. Pilih sesuai tugas Anda di perusahaan." />
      <div className="wrap space-y-16 pb-28">
        {bidang.map((b) => (
          <section key={b}>
            <h2 className="mb-6 text-2xl font-medium">{b}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {skema.filter((s) => s.bidang === b).map((s, i) => <Reveal key={s.slug} delay={i * 0.1}><SkemaCard s={s} /></Reveal>)}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
