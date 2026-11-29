import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/pagehero";
import CTASection from "@/components/sections/CTSsection";
import RelatedProjects from "@/components/sections/realetedproject";
import Reveal from "@/components/animations/reveal";
import { getProjectBySlug, getProjectSlugs, getRelatedProjects } from "@/lib/content";
import { imagePath, videoPath } from "@/lib/assets";

type Params = { slug: string };

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const related = await getRelatedProjects(project, 2);

  const blocks = [
    { label: "Background", text: project.background },
    { label: "Challenge", text: project.challenge },
    { label: "Solution", text: project.solution },
  ].filter((b) => b.text);

  const hasMedia = Boolean(project.cover || project.video);
  const gallery = project.gallery ?? [];

  return (
    <main id="main">
      <PageHero eyebrow={project.category} title={project.title} description={project.summary} />

      {/* Media utama */}
      {hasMedia && (
        <section className="container-acm pb-16 md:pb-24">
          <div className="relative aspect-video overflow-hidden bg-charcoal-elevated">
            {project.cover ? (
              <Image
                src={imagePath("portfolio", project.cover)}
                alt={project.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            ) : (
              <video
                src={videoPath("portfolio", project.video!)}
                poster={project.poster ? imagePath("portfolio", project.poster) : undefined}
                controls
                playsInline
                preload="none"
                className="size-full object-cover"
              />
            )}
          </div>
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-heading text-sm uppercase tracking-wide text-lime underline-offset-4 hover:underline"
            >
              Tonton video lengkap &rarr;
            </a>
          )}
        </section>
      )}

      {/* Client overview */}
      <section className="container-acm pb-16 md:pb-24">
        <dl className="grid gap-8 border-y border-line py-8 md:grid-cols-3">
          {[
            ["Client", project.client],
            ["Category", project.category],
            ["Year", project.year],
          ].map(([label, value]) => (
            <Reveal key={label}>
              <dt className="text-eyebrow text-lime">{label}</dt>
              <dd className="mt-2 font-heading text-2xl">{value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Background, Challenge, Solution */}
      {blocks.length > 0 && (
        <section className="theme-light section-space">
          <div className="container-acm space-y-14">
            {blocks.map((b) => (
              <Reveal key={b.label}>
                <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                  <p className="text-eyebrow text-violet">{b.label}</p>
                  <p className="max-w-2xl text-lg">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="section-space">
          <div className="container-acm">
            <Reveal>
              <p className="text-eyebrow text-lime">Gallery</p>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {gallery.map((img) => (
                <Reveal key={img.src}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-elevated">
                    <Image
                      src={imagePath("portfolio", img.src)}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables */}
      {project.deliverables.length > 0 && (
        <section className="theme-light section-space">
          <div className="container-acm grid gap-10 md:grid-cols-[1fr_2fr]">
            <Reveal>
              <p className="text-eyebrow text-violet">Deliverables</p>
            </Reveal>
            <ul className="space-y-4">
              {project.deliverables.map((d) => (
                <li key={d} className="border-b border-line-dark pb-4 text-lg">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && <RelatedProjects projects={related} />}
      <CTASection />
    </main>
  );
}