import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FotoBanner, InArticleBox, PageHead } from "@/components/site/blocks";
import { getArtikel, getSkemaBySlug, tanggalId } from "@/lib/data";
import { fotoSkema } from "@/lib/foto";

export async function generateStaticParams() {
  return (await getArtikel()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/panduan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = (await getArtikel()).find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.judul, description: a.ringkas, alternates: { canonical: `/panduan/${a.slug}` }, openGraph: { type: "article", title: a.judul, description: a.ringkas, images: a.gambar?.url ? [`${a.gambar.url}?w=1200&h=630&fit=crop`] : fotoSkema[a.skema] ? [fotoSkema[a.skema].src] : undefined } };
}

export default async function Page({ params }: PageProps<"/panduan/[slug]">) {
  const { slug } = await params;
  const a = (await getArtikel()).find((x) => x.slug === slug);
  if (!a) notFound();
  const skema = await getSkemaBySlug(a.skema);
  const tengah = Math.ceil(a.isi.length / 2);

  return (
    <article>
      <PageHead title={a.judul} lead={a.ringkas}>
        <p className="mt-4 text-sm text-muted-foreground">Diperbarui {tanggalId(a.diperbarui)}. Dasar hukum: {a.dasar}. {a.ditinjau ? `Ditinjau oleh ${a.ditinjau}.` : "Belum ditinjau ahli."}</p>
      </PageHead>
      {!a.gambar?.url && fotoSkema[a.skema] && <FotoBanner f={fotoSkema[a.skema]} />}
      <div className="wrap pb-28">
        {a.gambar?.url && (
          <figure className="mb-10 max-w-4xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${a.gambar.url}?w=1600&h=900&fit=crop&auto=format`} alt={a.gambar.alt ?? ""} width={1600} height={900} fetchPriority="high" className="aspect-video w-full rounded-3xl object-cover" />
            {a.gambar.keterangan && <figcaption className="mt-2 text-sm text-muted-foreground">{a.gambar.keterangan}</figcaption>}
          </figure>
        )}
        <div className="max-w-2xl text-lg">
          {a.isi.map((b, i) => (
            <section key={b.h} className="mt-8 first:mt-0">
              <h2 className="text-2xl font-medium">{b.h}</h2>
              <p className="mt-2">{b.p}</p>
              {b.gambar?.url && (
                <figure className="my-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${b.gambar.url}?w=1200&auto=format`} alt={b.gambar.alt ?? ""} width={b.gambar.lebar} height={b.gambar.tinggi} loading="lazy" className="h-auto w-full rounded-2xl" />
                  {b.gambar.keterangan && <figcaption className="mt-2 text-sm text-muted-foreground">{b.gambar.keterangan}</figcaption>}
                </figure>
              )}
              {i === tengah - 1 && skema && <InArticleBox s={skema} />}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
