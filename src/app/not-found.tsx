import Link from "next/link";
import { btn, PageHead } from "@/components/site/blocks";

export default function NotFound() {
  return (
    <PageHead title="Halaman tidak ditemukan" lead="Alamat mungkin berubah.">
      <Link href="/" className={`${btn.solid} mt-8`}>Ke beranda</Link>
    </PageHead>
  );
}
