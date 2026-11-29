"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import AnimatedCounter from "@/components/animations/animatedcounter";
import Reveal from "@/components/animations/reveal";
import { company } from "@/data/company";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Introduction({ serviceCount }: { serviceCount: number }) {
  const root = useRef<HTMLElement>(null);
  const words = company.description.split(" ");

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".intro-word",
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="introduction" className="section-space">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-lime">Who We Are</p>
        </Reveal>

        <p className="mt-8 max-w-6xl font-heading text-3xl font-medium leading-tight md:text-5xl lg:text-6xl">
          {words.map((word, i) => (
            <span key={i} className="intro-word inline-block">
              {word}&nbsp;
            </span>
          ))}
        </p>

        <Reveal className="mt-16 border-t border-line pt-8">
          <p className="font-heading text-7xl font-bold text-lime md:text-9xl">
            <AnimatedCounter value={serviceCount} />
          </p>
          <p className="mt-2 text-muted">Layanan inti untuk membantu bisnis Anda tumbuh</p>
        </Reveal>
      </div>
    </section>
  );
}