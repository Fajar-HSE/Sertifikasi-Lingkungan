import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Training Jogja: Pelatihan Sertifikasi Kompetensi Lingkungan", template: "%s | Training Jogja" },
  description: "Pelatihan persiapan uji kompetensi BNSP bidang lingkungan: PPPA, POPAL, PPPU, dan pengelolaan limbah B3.",
  openGraph: { siteName: site.name, locale: "id_ID", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${outfit.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
