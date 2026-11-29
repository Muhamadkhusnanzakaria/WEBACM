"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = dot.current;
    const r = ring.current;
    if (!fine || reduce || !d || !r) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(d, "x", { duration: 0.1, ease: "power3" });
    const dotY = gsap.quickTo(d, "y", { duration: 0.1, ease: "power3" });
    const ringX = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ringY = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

    let visible = false;

    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const interactive = (e.target as Element | null)?.closest("a, button, [data-cursor]");
      gsap.to(r, { scale: interactive ? 1.8 : 1, duration: 0.3, ease: "power3.out" });
    };

    const hide = () => {
      visible = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    html.addEventListener("mouseleave", hide);

    return () => {
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      html.removeEventListener("mouseleave", hide);
    };
  });

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-[300] size-10 rounded-full border border-lime opacity-0"
      />
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-[300] size-2 rounded-full bg-lime opacity-0"
      />
    </>
  );
}