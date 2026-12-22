// Konten bawaan: dipakai selama Sanity belum diatur atau jenis kontennya masih kosong.
export type Skema = {
  slug: string;
  kode: string;
  nama: string;
  bidang: string;
  ringkas: string;
  regulasi: string;
  latar: string;
  peserta: string[];
  materi: string[];
  syarat: string[];
};

const syaratUmum = [
  "Latar pendidikan dan pengalaman kerja sesuai ketentuan skema LSP",
  "Bukti penugasan atau portofolio pada bidang terkait",
  "Identitas diri, ijazah terakhir, CV, dan pas foto",
];

// Garis besar materi adalah CONTOH. Ganti dengan unit dan kode SKKNI dari skema LSP mitra.
export const skema: Skema[] = [
  {
    slug: "pppa",
    kode: "PPPA",
    nama: "Penanggung Jawab Pengendalian Pencemaran Air",
    bidang: "Air",
    ringkas: "Untuk yang bertanggung jawab atas mutu air limbah dan kepatuhan baku mutu di usaha atau kegiatan.",
    regulasi: "Permen LHK No. P.5 Tahun 2018",
    latar: "Usaha dan kegiatan tertentu yang membuang atau memanfaatkan air limbah wajib menunjuk penanggung jawab yang kompetensinya dibuktikan dengan sertifikat. Cakupan kewajiban bergantung pada jenis usaha dan persetujuan lingkungannya.",
    peserta: ["HSE atau Environment Officer", "Environmental Engineer", "Supervisor utilitas", "Manajer pabrik"],
    materi: ["Identifikasi sumber pencemar air", "Penentuan karakteristik air limbah", "Penilaian tingkat pencemaran", "Pemantauan dan pelaporan", "K3 pada pengolahan air limbah"],
    syarat: syaratUmum,
  },
  {
    slug: "popal",
    kode: "POPAL",
    nama: "Penanggung Jawab Operasional Pengolahan Air Limbah",
    bidang: "Air",
    ringkas: "Untuk operator dan pengawas yang menjalankan instalasi pengolahan air limbah sehari-hari.",
    regulasi: "Permen LHK No. P.5 Tahun 2018",
    latar: "Instalasi pengolahan air limbah perlu dioperasikan oleh personel yang kompeten, dibuktikan dengan sertifikat.",
    peserta: ["Operator IPAL", "Teknisi utilitas", "Supervisor IPAL"],
    materi: ["Operasi instalasi pengolahan air limbah", "Perawatan instalasi", "Identifikasi bahaya", "Tanggap darurat"],
    syarat: syaratUmum,
  },
  {
    slug: "pppu",
    kode: "PPPU",
    nama: "Penanggung Jawab Pengendalian Pencemaran Udara",
    bidang: "Udara",
    ringkas: "Untuk yang mengelola emisi sumber tidak bergerak, pemantauan udara, dan pelaporannya.",
    regulasi: "Permen LHK No. P.6 Tahun 2018",
    latar: "Usaha dan kegiatan tertentu dengan sumber emisi wajib memiliki penanggung jawab pengendalian pencemaran udara yang bersertifikat.",
    peserta: ["HSE atau Environment Officer", "Environmental Engineer", "Supervisor produksi atau boiler", "Manajer pabrik"],
    materi: ["Identifikasi sumber emisi", "Karakterisasi pencemar udara", "Penilaian tingkat pencemaran", "Rencana pemantauan emisi", "K3 pengendalian pencemaran udara"],
    syarat: syaratUmum,
  },
  {
    slug: "plb3",
    kode: "PLB3",
    nama: "Pengelolaan Limbah B3",
    bidang: "Limbah B3",
    ringkas: "Untuk pengelola penyimpanan, pencatatan, dan penyerahan limbah B3.",
    regulasi: "PP No. 22 Tahun 2021 dan Permen LHK No. 6 Tahun 2021",
    latar: "Penghasil limbah B3 wajib mengelola limbahnya sesuai ketentuan, dan personel yang menanganinya perlu memiliki kompetensi yang sesuai.",
    peserta: ["Petugas TPS limbah B3", "HSE Officer", "Staf gudang dan logistik", "Supervisor produksi"],
    materi: ["Identifikasi limbah B3", "Penyimpanan limbah B3", "Pencatatan dan neraca limbah", "Penanganan keadaan darurat"],
    syarat: syaratUmum,
  },
];

export type Jadwal = {
  id: string;
  skema: string;
  periode: string;
  format: "Online" | "Offline" | "Hybrid";
  biaya?: string; // kosong = "Minta penawaran"
  sisaKursi?: number; // isi HANYA dengan angka nyata yang diperbarui admin
};

// PLACEHOLDER. Isi tanggal dan format resmi.
export const jadwal: Jadwal[] = [
  { id: "pppa-01", skema: "pppa", periode: "Tanggal menyusul", format: "Online" },
  { id: "popal-01", skema: "popal", periode: "Tanggal menyusul", format: "Hybrid" },
  { id: "pppu-01", skema: "pppu", periode: "Tanggal menyusul", format: "Online" },
  { id: "plb3-01", skema: "plb3", periode: "Tanggal menyusul", format: "Offline" },
];

export type Gambar = { url?: string; alt?: string; keterangan?: string; lebar?: number; tinggi?: number };
export type Artikel = {
  slug: string;
  judul: string;
  kategori: "Regulasi" | "Panduan";
  ringkas: string;
  diperbarui: string;
  dasar: string;
  skema: string;
  ditinjau?: string;
  gambar?: Gambar;
  isi: { h: string; p: string; gambar?: Gambar }[];
  /** Naskah lengkap; bila diisi, dipakai menggantikan `isi`. */
  markdown?: string;
  seoJudul?: string;
  deskripsiMeta?: string;
  penulis?: string;
  diterbitkan?: string;
};

export const artikel: Artikel[] = [
  {
    slug: "cara-menyusun-neraca-limbah-b3",
    judul: "Cara Menyusun Neraca Limbah B3",
    kategori: "Panduan",
    ringkas: "Langkah mencatat limbah B3 masuk, keluar, dan tersimpan agar angkanya bisa ditelusuri.",
    diperbarui: "2026-12-22",
    dasar: "PP No. 22 Tahun 2021; Permen LHK No. 6 Tahun 2021",
    skema: "plb3",
    isi: [
      { h: "Daftar jenis limbah", p: "Catat setiap jenis limbah B3 beserta kode, sumber, dan satuan beratnya. Satu jenis limbah, satu baris." },
      { h: "Catat timbulan dan penyerahan", p: "Isi tanggal dan berat saat limbah dihasilkan, lalu saat diserahkan kepada pihak berizin. Simpan manifesnya." },
      { h: "Hitung sisa", p: "Sisa di TPS sama dengan saldo awal ditambah timbulan dikurangi yang diserahkan. Cocokkan dengan penimbangan fisik secara berkala." },
      { h: "Periksa batas simpan", p: "Masa simpan bergantung pada kategori dan jumlah limbah. Periksa ketentuan yang berlaku dan persetujuan lingkungan perusahaan Anda." },
    ],
  },
  {
    slug: "siapa-wajib-punya-pppa",
    judul: "Siapa yang Perlu Memiliki Penanggung Jawab Pengendalian Pencemaran Air?",
    kategori: "Regulasi",
    ringkas: "Cara mengecek apakah kewajiban PPPA berlaku untuk perusahaan Anda.",
    diperbarui: "2026-12-22",
    dasar: "Permen LHK No. P.5 Tahun 2018",
    skema: "pppa",
    isi: [
      { h: "Mulai dari persetujuan lingkungan", p: "Periksa apakah usaha Anda membuang atau memanfaatkan air limbah dan apa yang tertulis pada persetujuan lingkungan serta persetujuan teknisnya." },
      { h: "Bedakan dua peran", p: "PPPA bertanggung jawab atas pengendalian pencemaran. POPAL bertanggung jawab atas operasi instalasi pengolahan." },
      { h: "Konfirmasi ke sumber resmi", p: "Peraturan dapat berubah. Cocokkan dengan JDIH KLH/BPLH atau konsultasikan dengan instansi lingkungan setempat." },
    ],
  },
  {
    slug: "persiapan-proper",
    judul: "Menyiapkan Dokumen Kompetensi Personel untuk PROPER",
    kategori: "Regulasi",
    ringkas: "Dokumen personel yang perlu dirapikan sebelum periode penilaian.",
    diperbarui: "2026-12-22",
    dasar: "Permen LH/BPLH No. 7 Tahun 2025",
    skema: "pppu",
    isi: [
      { h: "Petakan peran", p: "Tentukan siapa yang memegang pengendalian pencemaran air, udara, dan pengelolaan limbah B3 di perusahaan." },
      { h: "Kumpulkan bukti", p: "Siapkan sertifikat kompetensi, surat penunjukan, dan catatan masa berlakunya." },
      { h: "Baca kriteria resminya", p: "Rincian penilaian ada pada lampiran peraturan. Gunakan naskah resmi, bukan rangkuman." },
    ],
  },
];
