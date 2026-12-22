// Logo bawaan mitra LSP. Dipakai selama jenis konten "mitra" di Sanity masih kosong.
// Nama dipakai sebagai teks alternatif; nama logo pertama belum diketahui.
export const mitraBawaan = [
  "Mitra LSP 1",
  "LSP Rimbawan dan Lingkungan",
  "LSP Laguna",
  "LSP LALINSA",
  "LSP LH Envirotama",
  "LSP Lingkungan Hidup Nusantara (LHN)",
  "LSP LIK",
  "LSP Lingkungan Hidup Indonesia",
  "LSP Lingkungan Hidup Nasional (LHNas)",
].map((nama, i) => ({ nama, logo: `/mitra/lsp-${i + 1}.webp`, lisensi: undefined as string | undefined }));
