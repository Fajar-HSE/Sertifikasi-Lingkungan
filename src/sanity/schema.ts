import { defineArrayMember, defineField, defineType } from "sanity";

const teks = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "string", validation: (r) => r.required() });
const paragraf = (name: string, title: string) =>
  defineField({ name, title, type: "text", rows: 4, validation: (r) => r.required() });
const daftar = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] });
const urutan = defineField({ name: "urutan", title: "Urutan tampil", type: "number", initialValue: 10 });
const slug = (source: string) =>
  defineField({ name: "slug", title: "Alamat halaman", type: "slug", options: { source }, validation: (r) => r.required() });
const gambar = (title: string, description: string) =>
  defineField({
    name: "gambar",
    title,
    description,
    type: "image",
    fields: [
      defineField({
        name: "alt",
        title: "Deskripsi gambar",
        type: "string",
        description: "Jelaskan isi gambar, untuk pembaca layar dan mesin pencari.",
        validation: (r) => r.custom((v, c) => ((c.parent as { asset?: unknown })?.asset && !v ? "Isi deskripsi gambar" : true)),
      }),
      defineField({ name: "keterangan", title: "Keterangan di bawah gambar", type: "string" }),
    ],
  });
const keSkema = defineField({ name: "skema", title: "Skema terkait", type: "reference", to: [{ type: "skema" }], validation: (r) => r.required() });

export const schemaTypes = [
  defineType({
    name: "jadwal",
    title: "Jadwal pelatihan",
    type: "document",
    fields: [
      keSkema,
      teks("periode", "Tanggal", "Contoh: 10–12 Februari 2027"),
      defineField({ name: "format", title: "Format", type: "string", options: { list: ["Online", "Offline", "Hybrid"], layout: "radio" }, validation: (r) => r.required() }),
      defineField({ name: "biaya", title: "Biaya", type: "string", description: "Kosongkan untuk menampilkan \"minta penawaran\"." }),
      defineField({ name: "sisaKursi", title: "Sisa kursi", type: "number", description: "Isi hanya dengan angka nyata. Kosongkan untuk menyembunyikan.", validation: (r) => r.min(0).integer() }),
      urutan,
    ],
    preview: { select: { title: "skema.kode", subtitle: "periode" } },
  }),
  defineType({
    name: "skema",
    title: "Skema sertifikasi",
    type: "document",
    fields: [
      teks("kode", "Kode", "Contoh: PPPA"),
      teks("nama", "Nama skema"),
      slug("kode"),
      teks("bidang", "Bidang", "Contoh: Air, Udara, Limbah B3"),
      paragraf("ringkas", "Ringkasan"),
      teks("regulasi", "Dasar hukum"),
      paragraf("latar", "Latar belakang regulasi"),
      daftar("peserta", "Siapa yang perlu ikut"),
      daftar("materi", "Unit kompetensi / materi"),
      daftar("syarat", "Persyaratan peserta"),
      urutan,
    ],
    preview: { select: { title: "kode", subtitle: "nama" } },
  }),
  defineType({
    name: "artikel",
    title: "Artikel",
    type: "document",
    fields: [
      teks("judul", "Judul"),
      slug("judul"),
      defineField({ name: "kategori", title: "Kategori", type: "string", options: { list: ["Regulasi", "Panduan"], layout: "radio" }, validation: (r) => r.required() }),
      paragraf("ringkas", "Ringkasan"),
      defineField({ name: "diperbarui", title: "Tanggal diperbarui", type: "date", validation: (r) => r.required() }),
      teks("dasar", "Dasar hukum"),
      defineField({ name: "ditinjau", title: "Ditinjau oleh", type: "string", description: "Kosongkan bila belum ditinjau ahli." }),
      defineField({ ...keSkema, description: "Opsional. Kosongkan bila artikel membahas semua skema.", validation: undefined }),
      defineField({ name: "seoJudul", title: "Judul SEO", type: "string", description: "Judul di hasil pencarian, idealnya di bawah 60 karakter. Kosong = judul artikel.", validation: (r) => r.max(70).warning() }),
      defineField({ name: "deskripsiMeta", title: "Deskripsi meta", type: "text", rows: 3, description: "Cuplikan di hasil pencarian, 120-160 karakter. Kosong = ringkasan.", validation: (r) => r.max(160).warning() }),
      defineField({ name: "penulis", title: "Penulis", type: "string" }),
      defineField({ name: "diterbitkan", title: "Tanggal terbit", type: "date" }),
      gambar("Gambar header", "Tampil di bawah judul, dipotong ke rasio 16:9."),
      defineField({
        name: "isi",
        title: "Bagian artikel",
        type: "array",
        of: [defineArrayMember({ type: "object", name: "bagian", fields: [teks("h", "Subjudul"), paragraf("p", "Isi"), gambar("Gambar (opsional)", "Tampil setelah teks bagian ini.")], preview: { select: { title: "h", media: "gambar" } } })],
        validation: (r) => r.custom((v, c) => (v?.length || (c.document as { markdown?: string })?.markdown ? true : "Isi bagian artikel atau naskah Markdown")),
      }),
      defineField({ name: "markdown", title: "Naskah lengkap (Markdown)", type: "text", rows: 30, description: "Mendukung subjudul (##), tabel, daftar, tautan, dan gambar. Bila diisi, \"Bagian artikel\" diabaikan." }),
    ],
    preview: { select: { title: "judul", subtitle: "kategori" } },
  }),
  defineType({
    name: "mitra",
    title: "Mitra LSP",
    type: "document",
    fields: [
      teks("nama", "Nama LSP"),
      defineField({ name: "lisensi", title: "Nomor lisensi BNSP", type: "string" }),
      defineField({ name: "logo", title: "Logo", type: "image", description: "Unggah hanya bila LSP sudah mengizinkan." }),
      urutan,
    ],
  }),
];
