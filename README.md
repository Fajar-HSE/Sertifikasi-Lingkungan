# Training Jogja

Next.js (App Router) + TypeScript + Tailwind + shadcn/ui. Animasi: Scroll Craft (`public/scrollcraft`, MIT), Motion, Lenis.

## Jalankan
    npm run dev                  # pengembangan, http://localhost:3000
    npm run build; npm run start # versi produksi

## Sanity (editor konten)
Editor berjalan terpisah dari situs, agar ukuran Worker tetap kecil. Proyek `tr66ykvu`, dataset `production`.

    npx sanity login
    npm run studio          # editor lokal, http://localhost:3333
    npm run studio:deploy   # terbitkan editor ke <nama>.sanity.studio

Jenis konten yang kosong memakai isi bawaan `src/lib/fallback.ts`. Paket gratis: dataset publik, jadi jangan simpan data prospek di Sanity.

## Deploy ke Cloudflare Workers
1. Aktifkan R2 di akun Cloudflare (dipakai untuk cache halaman).
2. Workers & Pages, Create, Import a repository. Nama Worker: `sertifikasi-lingkungan`.
   - Build command: `npm run cf:build`
   - Deploy command: `npm run cf:deploy`
3. Settings Worker, Variables and Secrets: `SANITY_WEBHOOK_SECRET` dan `LEAD_WEBHOOK_URL` (tipe Secret).
4. Settings, Domains & Routes: tambahkan `sertifikasilingkungan.my.id`.
5. Di Sanity Manage, buat webhook ke `https://sertifikasilingkungan.my.id/api/revalidate` (create, update, delete) dengan Secret yang sama.

## Sebelum terbit
1. Salin `.env.example` ke `.env.local`: nomor WhatsApp dan `LEAD_WEBHOOK_URL`.
2. Lewat editor Sanity: isi jadwal, biaya, materi (unit SKKNI), dan tinjau artikel serta dasar hukum.
3. Lewat editor Sanity, menu Mitra LSP: unggah logo mitra yang sudah berizin.
4. `src/app/(site)/tentang/page.tsx`: legalitas, mitra LSP, instruktur.
5. `src/app/(site)/kebijakan-privasi/page.tsx`: tinjau naskah dan tetapkan masa simpan data.
