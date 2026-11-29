"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "@/components/ui/button";
import Magnetic from "@/components/animations/magnetic";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lines = [
  { text: "We create.", className: "" },
  { text: "We innovate.", className: "text-lime" },
  { text: "We grow.", className: "text-outline" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Reduced motion: tampilkan semua tanpa animasi
      if (reduce) {
        gsap.set(".reveal-init", { autoAlpha: 1 });
        return;
      }

      // Floating shapes (loop halus)
      const floaters = gsap.utils.toArray<HTMLElement>("[data-float]", root.current);
      floaters.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -24 : 24,
          rotation: i % 2 === 0 ? 8 : -8,
          duration: 3 + i * 0.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      // Parallax saat scroll: hanya layar >= 768px agar mobile tetap ringan
      if (window.matchMedia("(min-width: 768px)").matches) {
        const layers = gsap.utils.toArray<HTMLElement>("[data-parallax]", root.current);
        layers.forEach((el) => {
          gsap.to(el, {
            y: Number(el.dataset.parallax),
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }

      // Animasi masuk, dijalankan setelah preloader selesai
      const intro = contextSafe!(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(
          ".hero-line-inner",
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12 },
        )
          .fromTo(
            ".hero-fade",
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 },
            "-=0.7",
          )
          .fromTo(
            "[data-float]",
            { scale: 0.6, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.12 },
            "-=1",
          );
      });

      if (document.documentElement.dataset.preloader === "done") {
        intro();
      } else {
        window.addEventListener("acm:preloader-done", intro, { once: true });
      }

      return () => window.removeEventListener("acm:preloader-done", intro);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-12 pt-32 md:pb-16"
    >
      {/* Floating visual (dekoratif). Wrapper luar = parallax, elemen dalam = floating */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-parallax="-140" className="absolute right-[8%] top-[18%]">
          <div data-float className="reveal-init size-20 rounded-full bg-lime md:size-32" />
        </div>
        <div data-parallax="-60" className="absolute right-[24%] top-[40%]">
          <div
            data-float
            className="reveal-init size-28 rounded-full border-2 border-violet md:size-48"
          />
        </div>
        <div data-parallax="-200" className="absolute right-[5%] top-[52%]">
          <div
            data-float
            className="reveal-init size-16 rotate-12 rounded-2xl border border-line bg-violet/20 md:size-24"
          />
        </div>
      </div>

      <div className="container-acm relative z-10">
        <p className="hero-fade reveal-init text-eyebrow text-lime">Creative Digital Agency</p>

        <h1 className="text-display-hero mt-6">
          {lines.map((line) => (
            <span key={line.text} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span className={cn("hero-line-inner reveal-init inline-block", line.className)}>
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="hero-fade reveal-init max-w-md text-lg text-muted md:text-xl">
            We transform ideas into meaningful digital experiences.
          </p>
          <div className="hero-fade reveal-init flex flex-wrap gap-3">
            <Magnetic>
              <Button href="/works">Explore Our Works</Button>
            </Magnetic>
            <Magnetic>
              <Button href="/contact" variant="outline">
                {"Let's Talk"}
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}