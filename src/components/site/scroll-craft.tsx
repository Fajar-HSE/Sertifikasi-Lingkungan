"use client";
import Script from "next/script";
import { useEffect, useRef, useState, type ReactNode } from "react";

declare global {
  interface Window {
    ScrollCraft?: { mount: (root: Element) => { destroy: () => void } };
  }
}

/** Memasang mesin Scroll Craft pada markup data-sc-* dan melepasnya saat halaman ditinggalkan. */
export function ScrollCraftRoot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready || !ref.current || !window.ScrollCraft) return;
    const instance = window.ScrollCraft.mount(ref.current);
    return () => instance.destroy();
  }, [ready]);

  return (
    <div ref={ref}>
      <Script src="/scrollcraft/scrollcraft.js" onReady={() => setReady(true)} />
      <span data-sc-progress aria-hidden="true" />
      {children}
    </div>
  );
}
