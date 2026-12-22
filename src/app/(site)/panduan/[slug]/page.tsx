import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InArticleBox, PageHead } from "@/components/site/blocks";
import { getArtikel, getSkemaBySlug, tanggalId } from "@/lib/data";

export async function generateStaticParams() {
  return (await getArtikel()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/panduan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = (await getArtikel()).find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.judul, description: a.ringkas, alternates: { canonical: `/panduan/${a.slug}` }, openGraph: { type: "article", title: a.judul, description: a.ringkas } };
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
      <div className="wrap pb-28">
        <div className="max-w-2xl text-lg">
          {a.isi.map((b, i) => (
            <section key={b.h} className="mt-8 first:mt-0">
              <h2 className="text-2xl font-medium">{b.h}</h2>
              <p className="mt-2">{b.p}</p>
              {i === tengah - 1 && skema && <InArticleBox s={skema} />}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
