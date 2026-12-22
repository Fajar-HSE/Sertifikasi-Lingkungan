// Foto ilustrasi dari Unsplash (Unsplash License: bebas dipakai komersial, atribusi tidak wajib).
// Bukan dokumentasi kegiatan Training Jogja. Ganti dengan foto asli bila sudah ada.
export type Foto = { src: string; alt: string; sumber: string };

const u = (id: string) => `https://unsplash.com/photos/${id}`;

export const foto = {
  ipal: { src: "/foto/ipal.webp", alt: "Kolam dan tangki pengolahan air limbah dilihat dari atas", sumber: u("6wSevhW1Dzc") },
  clarifier: { src: "/foto/clarifier.webp", alt: "Deretan bak pengendap bundar di instalasi pengolahan air", sumber: u("XS5wlyyRKq0") },
  cerobong: { src: "/foto/cerobong.webp", alt: "Asap keluar dari cerobong pabrik", sumber: u("froTxoyOtY0") },
  drum: { src: "/foto/drum.webp", alt: "Drum logam berkarat dengan cat mengelupas", sumber: u("FU5aWZv-fug") },
  alurKonsultasi: { src: "/foto/alur-konsultasi.webp", alt: "Dua orang memeriksa dokumen bersama di meja", sumber: u("HJckKnwCXxQ") },
  alurPelatihan: { src: "/foto/alur-pelatihan.webp", alt: "Pengajar menjelaskan materi di layar kepada peserta", sumber: u("rOvpex8XDeU") },
  alurPortofolio: { src: "/foto/alur-portofolio.webp", alt: "Berkas dan map dokumen di atas meja", sumber: u("sW02MHv37yk") },
  alurUji: { src: "/foto/alur-uji.webp", alt: "Pria memegang clipboard sambil memeriksa mesin di pabrik", sumber: u("VFrbWve7eAs") },
  kelas: { src: "/foto/kelas.webp", alt: "Pengajar berdiri di depan peserta di ruang kelas", sumber: u("4OIJ82c6MtU") },
  lanskap: { src: "/foto/lanskap.webp", alt: "Sawah hijau dengan latar pegunungan", sumber: u("WGzlqPEvqLk") },
  fasilitas: { src: "/foto/fasilitas.webp", alt: "Fasilitas industri di antara perbukitan dan hutan", sumber: u("17vmCO_OnOo") },
} satisfies Record<string, Foto>;

export const fotoSkema: Record<string, Foto> = {
  pppa: foto.ipal,
  popal: foto.clarifier,
  pppu: foto.cerobong,
  plb3: foto.drum,
};
