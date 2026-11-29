"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { imagePath, videoPath } from "@/lib/assets";

export default function ProjectCard({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    video.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <Link
      href={`/works/${project.slug}`}
      data-cursor
      onPointerEnter={play}
      onPointerLeave={stop}
      className="group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-elevated">
        {project.cover ? (
          <Image
            src={imagePath("portfolio", project.cover)}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
            Placeholder gambar. Simpan file di public/assets/images/portfolio/
          </div>
        )}
        {project.video && (
          <video
            ref={video}
            src={videoPath("portfolio", project.video)}
            poster={project.poster ? imagePath("portfolio", project.poster) : undefined}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <span className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-lime text-charcoal opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight aria-hidden="true" className="size-5" />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-2xl font-bold transition-colors group-hover:text-lime">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.category}</p>
        </div>
        <span className="text-sm text-muted">{project.year}</span>
      </div>
    </Link>
  );
}