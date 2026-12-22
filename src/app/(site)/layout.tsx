import { Footer } from "@/components/site/blocks";
import { Header } from "@/components/site/header";
import { SmoothScroll } from "@/components/site/motion";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Lewati ke isi utama</a>
      <SmoothScroll>
        <Header />
        <main id="isi">{children}</main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
