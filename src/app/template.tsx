"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { getLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Kunjungan pertama ditangani preloader/hero, jadi tidak perlu fade
let isFirstLoad = true;

export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      getLenis()?.scrollTo(0, { immediate: true });

      if (isFirstLoad) {
        isFirstLoad = false;
        return;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      // Hanya opacity (tanpa transform) agar elemen fixed di dalamnya tidak terganggu
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "opacity,visibility",
          onComplete: () => ScrollTrigger.refresh(),
        },
      );
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}