// Menerbitkan artikel Markdown (dengan front matter) ke Sanity.
// Pakai: npx sanity exec scripts/terbit-artikel.mjs --with-user-token -- konfigurasi.json
// konfigurasi: { "md": "...", "gambar": [{ "file", "nama", "sebelum", "alt", "keterangan" }] }
// Tambahkan "--pratinjau keluaran.json" untuk menyusun dokumen tanpa mengunggah apa pun.
import { createReadStream, readFileSync, writeFileSync } from "node:fs";
import { getCliClient } from "sanity/cli";

const argumen = process.argv.slice(2).filter((a) => a !== "--");
const konfigurasi = JSON.parse(readFileSync(argumen.find((a) => a.endsWith(".json")), "utf8"));
const pratinjau = argumen.includes("--pratinjau") ? argumen[argumen.indexOf("--pratinjau") + 1] : null;
const client = pratinjau ? null : getCliClient({ apiVersion: "2025-08-15" });

const naskah = readFileSync(konfigurasi.md, "utf8").replace(/\r\n/g, "\n");
const [, kepala, badan] = naskah.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
const meta = Object.fromEntries(
  kepala.split("\n").map((b) => {
    const i = b.indexOf(":");
    return [b.slice(0, i).trim(), b.slice(i + 1).trim().replace(/^"(.*)"$/, "$1")];
  }),
);

let markdown = badan.trim();
for (const g of konfigurasi.gambar ?? []) {
  if (!markdown.includes(g.sebelum)) throw new Error(`Penanda tidak ditemukan: ${g.sebelum}`);
  const url = pratinjau
    ? g.pratinjau
    : (await client.assets.upload("image", createReadStream(g.file), { filename: `${g.nama}.webp` })).url;
  markdown = markdown.replace(g.sebelum, () => `![${g.alt}](${url} "${g.keterangan}")\n\n${g.sebelum}`);
}

const dokumen = {
  _id: `artikel-${meta.slug}`,
  _type: "artikel",
  judul: meta.title,
  slug: { _type: "slug", current: meta.slug },
  kategori: meta.category,
  ringkas: meta.description,
  seoJudul: meta.seo_title,
  deskripsiMeta: meta.meta_description,
  penulis: meta.penulis,
  diterbitkan: meta.diterbitkan,
  diperbarui: meta.diperbarui,
  dasar: konfigurasi.dasar,
  markdown,
};

if (pratinjau) writeFileSync(pratinjau, JSON.stringify({ ...dokumen, slug: meta.slug, isi: [] }));
else await client.createOrReplace(dokumen);
console.log(pratinjau ? "pratinjau dibuat" : `terbit: ${dokumen._id}`);
