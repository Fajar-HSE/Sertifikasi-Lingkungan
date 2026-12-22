"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site, waLink } from "@/lib/site";
import { btn } from "./blocks";

/** Pendaftaran: pesan disusun lalu dikirim peserta sendiri lewat WhatsApp. */
export function DaftarDialog({ program, label = "Daftar Sekarang", className = btn.clay }: { program: string; label?: string; className?: string }) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.location.href = waLink(`Halo ${site.name}, saya ${f.get("nama")} (${f.get("perusahaan") || "pribadi"}) ingin mendaftar: ${program}.`);
  }
  return (
    <Dialog>
      <DialogTrigger className={className}>{label}</DialogTrigger>
      <DialogContent data-lenis-prevent>
        <DialogHeader>
          <DialogTitle>Daftar: {program}</DialogTitle>
          <DialogDescription>{site.wa ? "Kami susun pesannya, Anda kirim lewat WhatsApp." : "Nomor WhatsApp pendaftaran belum diisi oleh pengelola."}</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          <Label htmlFor="d-nama">Nama</Label>
          <Input id="d-nama" name="nama" required autoComplete="name" />
          <Label htmlFor="d-pt">Perusahaan (opsional)</Label>
          <Input id="d-pt" name="perusahaan" autoComplete="organization" />
          <Button type="submit" size="lg" className="mt-2 h-11" disabled={!site.wa}>Lanjut ke WhatsApp</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Lead magnet: kontak disimpan hanya bila webhook sudah diatur. */
export function LeadForm({ file, judul }: { file: string; judul: string }) {
  const [setuju, setSetuju] = useState(false);
  const [status, setStatus] = useState<"idle" | "kirim" | "ok" | "nonaktif" | "gagal">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("kirim");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data, sumber: judul, setuju }) });
      setStatus(res.ok ? "ok" : res.status === 503 ? "nonaktif" : "gagal");
    } catch {
      setStatus("gagal");
    }
  }

  if (status === "ok" || status === "nonaktif")
    return (
      <div role="status" className="grid gap-3">
        <p>{status === "ok" ? "Terima kasih. Berkas siap diunduh." : "Penyimpanan kontak belum diaktifkan, jadi data Anda tidak disimpan. Berkas tetap bisa diunduh."}</p>
        <a href={file} download className={btn.solid}>Unduh berkas</a>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-3">
      <Label htmlFor="l-nama">Nama</Label>
      <Input id="l-nama" name="nama" required autoComplete="name" className="h-11 bg-card" />
      <Label htmlFor="l-wa">Nomor WhatsApp</Label>
      <Input id="l-wa" name="wa" required inputMode="tel" pattern="[0-9+ \-]{9,18}" autoComplete="tel" className="h-11 bg-card" />
      <Label htmlFor="l-email">Email (opsional)</Label>
      <Input id="l-email" name="email" type="email" autoComplete="email" className="h-11 bg-card" />
      <div className="mt-1 flex items-start gap-3 text-sm">
        <Checkbox id="l-setuju" checked={setuju} onCheckedChange={(v) => setSetuju(v === true)} />
        <label htmlFor="l-setuju">Saya setuju dihubungi terkait pelatihan dan sudah membaca <Link href="/kebijakan-privasi" className="underline">kebijakan privasi</Link>.</label>
      </div>
      <Button type="submit" size="lg" className="h-11" disabled={!setuju || status === "kirim"}>{status === "kirim" ? "Mengirim" : "Dapatkan berkas"}</Button>
      {status === "gagal" && <p role="alert" className="text-sm text-destructive">Gagal mengirim. Periksa koneksi lalu coba lagi.</p>}
    </form>
  );
}

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className={`${btn.solid} print:hidden`}>Simpan sebagai PDF</button>;
}
