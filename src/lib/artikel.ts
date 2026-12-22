// Bahan SEO yang diambil langsung dari naskah Markdown.
const polos = (s: string) => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").trim();

/** Gambar pertama di naskah, untuk pratinjau saat tautan dibagikan. */
export function gambarPertama(md?: string) {
  return md?.match(/!\[[^\]]*\]\((\S+?)(?:\s+"[^"]*")?\)/)?.[1];
}

/** Tanya jawab di bawah judul "## Pertanyaan yang sering muncul". */
export function tanyaJawab(md?: string) {
  const bagian = md?.split(/^## Pertanyaan yang sering muncul\s*$/m)[1]?.split(/^## /m)[0] ?? "";
  return bagian
    .split(/^### /m)
    .slice(1)
    .map((b) => {
      const [tanya, ...jawab] = b.split("\n");
      return { tanya: polos(tanya), jawab: polos(jawab.join("\n")) };
    })
    .filter((t) => t.tanya && t.jawab);
}
