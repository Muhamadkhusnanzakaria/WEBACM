"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { company } from "@/data/company";

gsap.registerPlugin(useGSAP);

const SEEN_KEY = "acm-preloader-seen";

/** Memberi sinyal ke komponen lain (mis. Hero) bahwa preloader selesai. */
function markDone() {
  document.documentElement.dataset.preloader = "done";
  window.dispatchEvent(new Event("acm:preloader-done"));
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN_KEY) === "1";
      } catch {
        /* storage diblokir: abaikan */
      }

      // Lewati preloader untuk reduced-motion atau kunjungan ulang dalam sesi yang sama
      if (reduce || seen) {
        gsap.set(el, { display: "none" });
        markDone();
        return;
      }

      const html = document.documentElement;
      html.style.overflow = "hidden";
      html.dataset.preloader = "running";

      const counter = { value: 0 };
      const tl = gsap.timeline();

      tl.from(".pre-logo", { yPercent: 110, duration: 0.9, ease: "expo.out" })
        .to(
          counter,
          {
            value: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) {
                count.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
              }
            },
          },
          0.1,
        )
        .to(el, { yPercent: -100, duration: 1, ease: "expo.inOut" }, ">0.2")
        .add(markDone, "-=0.55")
        .set(el, { display: "none" })
        .add(() => {
          html.style.overflow = "";
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* abaikan */
          }
        });

      return () => {
        html.style.overflow = "";
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-charcoal p-[var(--gutter)] text-offwhite"
    >
      <p className="text-eyebrow text-muted">{company.name}</p>
      <div className="flex items-end justify-between">
        <div className="overflow-hidden pb-[0.1em]">
          <div className="pre-logo text-display text-lime">{company.shortName}</div>
        </div>
        <span ref={count} className="font-heading text-4xl tabular-nums md:text-7xl">
          000
        </span>
      </div>
    </div>
  );
}