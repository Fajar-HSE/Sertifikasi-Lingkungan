import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FotoBanner, InArticleBox, PageHead } from "@/components/site/blocks";
import { Markdown } from "@/components/site/markdown";
import { gambarPertama, tanyaJawab } from "@/lib/artikel";
import { getArtikel, getSkemaBySlug, tanggalId } from "@/lib/data";
import { foto, fotoSkema } from "@/lib/foto";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  return (await getArtikel()).map((a) => ({ slug: a.slug }));
}

type Data = Awaited<ReturnType<typeof getArtikel>>[number];

const gambarBagikan = (a: Data) =>
  a.gambar?.url ? `${a.gambar.url}?w=1200&h=630&fit=crop` : (gambarPertama(a.markdown) ?? (fotoSkema[a.skema] ?? foto.fasilitas).src);

export async function generateMetadata({ params }: PageProps<"/panduan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = (await getArtikel()).find((x) => x.slug === slug);
  if (!a) return {};
  const judul = a.seoJudul || a.judul;
  const deskripsi = a.deskripsiMeta || a.ringkas;
  const gambar = gambarBagikan(a);
  return {
    title: a.seoJudul ? { absolute: a.seoJudul } : a.judul,
    description: deskripsi,
    alternates: { canonical: `/panduan/${a.slug}` },
    authors: a.penulis ? [{ name: a.penulis }] : undefined,
    openGraph: { type: "article", url: `/panduan/${a.slug}`, siteName: site.name, locale: "id_ID", title: judul, description: deskripsi, images: [gambar], publishedTime: a.diterbitkan ?? undefined, modifiedTime: a.diperbarui, authors: a.penulis ? [a.penulis] : undefined },
    twitter: { card: "summary_large_image", title: judul, description: deskripsi, images: [gambar] },
  };
}

/** Data terstruktur untuk mesin pencari. */
function jsonLd(a: Data) {
  const url = `${site.url}/panduan/${a.slug}`;
  const lembaga = { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/logo.svg` };
  const faq = tanyaJawab(a.markdown);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: a.judul, description: a.deskripsiMeta || a.ringkas, image: new URL(gambarBagikan(a), site.url).href, datePublished: a.diterbitkan ?? a.diperbarui, dateModified: a.diperbarui, inLanguage: "id-ID", mainEntityOfPage: url, author: a.penulis ? { "@type": "Person", name: a.penulis } : lembaga, publisher: lembaga },
      { "@type": "BreadcrumbList", itemListElement: [["Beranda", site.url], ["Panduan", `${site.url}/panduan`], [a.judul, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      ...(faq.length ? [{ "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.tanya, acceptedAnswer: { "@type": "Answer", text: f.jawab } })) }] : []),
    ],
  }).replace(/</g, "\\u003c");
}

export default async function Page({ params }: PageProps<"/panduan/[slug]">) {
  const { slug } = await params;
  const a = (await getArtikel()).find((x) => x.slug === slug);
  if (!a) notFound();
  const skema = await getSkemaBySlug(a.skema);
  const tengah = Math.ceil(a.isi.length / 2);

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(a) }} />
      <PageHead title={a.judul} lead={a.ringkas}>
        <p className="mt-4 text-sm text-muted-foreground">{a.penulis ? `Oleh ${a.penulis}. ` : ""}Diperbarui {tanggalId(a.diperbarui)}. Dasar hukum: {a.dasar}. {a.ditinjau ? `Ditinjau oleh ${a.ditinjau}.` : "Belum ditinjau ahli."}</p>
      </PageHead>
      {!a.gambar?.url && <FotoBanner f={fotoSkema[a.skema] ?? foto.fasilitas} />}
      <div className="wrap pb-28">
        {a.gambar?.url && (
          <figure className="mb-10 max-w-4xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${a.gambar.url}?w=1600&h=900&fit=crop&auto=format`} alt={a.gambar.alt ?? ""} width={1600} height={900} fetchPriority="high" className="aspect-video w-full rounded-3xl object-cover" />
            {a.gambar.keterangan && <figcaption className="mt-2 text-sm text-muted-foreground">{a.gambar.keterangan}</figcaption>}
          </figure>
        )}
        <div className="max-w-3xl text-lg">
          {a.markdown ? (
            <>
              <Markdown teks={a.markdown} />
              {skema && <InArticleBox s={skema} />}
            </>
          ) : a.isi.map((b, i) => (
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
