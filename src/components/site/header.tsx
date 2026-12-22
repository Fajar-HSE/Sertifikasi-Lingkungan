"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { nav, site, waLink } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setHidden(y > 320 && y > (scrollY.getPrevious() ?? 0)));

  return (
    <motion.header
      className="fixed inset-x-0 top-3 z-50"
      animate={{ y: hidden && !open ? -96 : 0 }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="wrap">
        <div className="flex h-16 items-center justify-between gap-2 rounded-full border bg-cream/90 pr-2 pl-3 sm:gap-4 sm:pl-5 shadow-[0_8px_30px_-12px_rgba(20,32,26,.25)] backdrop-blur">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo.svg" alt={site.name} width={815} height={212} className="h-8 w-auto sm:h-9 lg:h-8 xl:h-9" />
          </Link>
          <nav aria-label="Utama" className="hidden items-center gap-4 whitespace-nowrap text-[0.95rem] font-medium text-muted-foreground lg:flex xl:gap-6">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-ink">{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={waLink("Halo Training Jogja, saya ingin bertanya tentang pelatihan.")} className="rounded-full bg-clay px-4 py-2.5 sm:px-5 text-sm font-semibold text-ink transition hover:brightness-105">
              WhatsApp
            </a>
            <button type="button" className="grid size-11 place-items-center rounded-full border lg:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav aria-label="Menu ponsel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-2 grid gap-1 rounded-3xl border bg-cream p-3 shadow-xl lg:hidden">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-medium hover:bg-muted">{n.label}</Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
