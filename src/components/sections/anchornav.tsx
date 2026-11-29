"use client";

import type { MouseEvent } from "react";
import { getLenis } from "@/lib/lenis";

interface Item {
  id: string;
  label: string;
}

export default function AnchorNav({ items }: { items: Item[] }) {
  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav aria-label="Pilih kelompok paket" className="container-acm pb-16 md:pb-24">
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={go(item.id)}
              data-cursor
              className="inline-block rounded-full border border-line px-5 py-2 font-heading text-xs uppercase tracking-wide transition-colors hover:border-lime hover:text-lime"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}