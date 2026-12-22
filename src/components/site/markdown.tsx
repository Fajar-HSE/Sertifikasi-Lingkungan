import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { site } from "@/lib/site";

const tautan = "font-medium text-forest underline decoration-clay decoration-2 underline-offset-4";

const komponen: Components = {
  h2: (p) => <h2 className="mt-12 text-2xl font-medium md:text-3xl">{p.children}</h2>,
  h3: (p) => <h3 className="mt-8 text-xl font-medium">{p.children}</h3>,
  // Gambar berdiri sendiri dirender sebagai figure, yang tidak boleh berada di dalam <p>
  p: ({ node, children }) => {
    const hanyaGambar = node?.children.length === 1 && node.children[0].type === "element" && node.children[0].tagName === "img";
    return hanyaGambar ? <>{children}</> : <p className="mt-4">{children}</p>;
  },
  ul: (p) => <ul className="mt-4 list-disc space-y-2 pl-6">{p.children}</ul>,
  ol: (p) => <ol className="mt-4 list-decimal space-y-2 pl-6">{p.children}</ol>,
  a: ({ href = "", children }) =>
    href.startsWith(site.url) || href.startsWith("/") ? (
      <Link href={href.replace(site.url, "") || "/"} className={tautan}>{children}</Link>
    ) : (
      <a href={href} className={tautan}>{children}</a>
    ),
  table: (p) => (
    <div className="mt-6 overflow-x-auto rounded-2xl border bg-card">
      <table className="w-full min-w-[36rem] text-left text-base">{p.children}</table>
    </div>
  ),
  th: (p) => <th className="bg-secondary px-4 py-3 font-semibold">{p.children}</th>,
  td: (p) => <td className="border-t px-4 py-3 align-top">{p.children}</td>,
  img: ({ src, alt, title }) => {
    if (typeof src !== "string") return null;
    // Alamat aset Sanity memuat ukuran asli, mis. ...-1200x675.webp
    const [, lebar, tinggi] = src.match(/-(\d+)x(\d+)\.\w+$/) ?? [];
    const tegak = Number(tinggi) > Number(lebar);
    return (
      <figure className={`my-8 ${tegak ? "mx-auto max-w-md" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src.includes("cdn.sanity.io") ? `${src}?w=1200&auto=format` : src} alt={alt ?? ""} width={lebar} height={tinggi} loading="lazy" className="h-auto w-full rounded-2xl border" />
        {title && <figcaption className="mt-2 text-sm text-muted-foreground">{title}</figcaption>}
      </figure>
    );
  },
};

export function Markdown({ teks }: { teks: string }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]} components={komponen}>{teks}</ReactMarkdown>;
}
