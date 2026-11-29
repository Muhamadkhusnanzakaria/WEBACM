import ProjectCard from "@/components/cards/projectcard";
import Reveal from "@/components/animations/reveal";
import type { Project } from "@/types";

interface Props {
  projects: Project[];
  emptyText?: string; // dipertahankan agar pemanggil lama tetap valid; tidak ditampilkan
}

export default function RelatedProjects({ projects }: Props) {
  if (projects.length === 0) return null;

  return (
    <section className="section-space">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-lime">Related Projects</p>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.slug}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}