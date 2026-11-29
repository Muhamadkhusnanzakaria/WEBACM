"use client";

import { useEffect } from "react";
import { getLenis } from "@/lib/lenis";

/** Scroll ke #anchor setelah halaman dimuat (template.tsx me-reset scroll ke atas). */
export default function HashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -96, duration: 1.2 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 400);

    return () => window.clearTimeout(timer);
  }, []);

  return null;
}