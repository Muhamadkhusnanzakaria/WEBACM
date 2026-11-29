"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProjectCard from "@/components/cards/projectcard";
import type { Project } from "@/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SelectedWorks({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const list = projects.slice(0, 6);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin section, geser track ke samping mengikuti scroll
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const vp = viewport.current;
        const tr = track.current;
        if (!vp || !tr) return;

        const distance = () => Math.max(0, tr.scrollWidth - vp.clientWidth);
        if (distance() === 0) return;

        vp.style.overflow = "hidden";

        gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          vp.style.overflow = "";
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="works"
      className="flex min-h-svh flex-col justify-center py-20 md:py-24"
    >
      <div className="container-acm flex items-end justify-between gap-6">
        <div>
          <p className="text-eyebrow text-lime">Selected Works</p>
          <h2 className="text-display-md mt-4">Projects we are proud of.</h2>
        </div>
        <Link
          href="/works"
          className="hidden shrink-0 font-heading text-sm uppercase tracking-wide text-lime underline-offset-4 hover:underline md:block"
        >
          View all
        </Link>
      </div>

      <div ref={viewport} className="mt-10 overflow-x-auto md:mt-12">
        <div
          ref={track}
          className="flex w-max gap-6 px-[var(--gutter)] md:gap-10"
        >
          {list.map((project) => (
            <div key={project.slug} className="w-[78vw] shrink-0 md:w-[34vw] md:max-w-[560px]">
              <ProjectCard project={project} />
            </div>
          ))}

          <Link
            href="/works"
            data-cursor
            className="group flex w-[78vw] shrink-0 flex-col justify-between bg-lime p-8 text-charcoal md:w-[26vw] md:max-w-[420px]"
          >
            <ArrowUpRight
              aria-hidden="true"
              className="size-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
            <span className="font-heading text-4xl font-bold md:text-5xl">See all works</span>
          </Link>
        </div>
      </div>
    </section>
  );
}