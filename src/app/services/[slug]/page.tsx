import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/pagehero";
import CTASection from "@/components/sections/CTSsection";
import RelatedProjects from "@/components/sections/realetedproject";
import ServicePricing from "@/components/sections/servicepricing";
import Button from "@/components/ui/button";
import Reveal from "@/components/animations/reveal";
import {
  getPricingByService,
  getProjectsByService,
  getServiceBySlug,
  getServices,
} from "@/lib/content";

type Params = { slug: string };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return { title: service.title, description: service.shortDescription };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = await getProjectsByService(service.slug);
  const pricing = await getPricingByService(service.slug);

  return (
    <main id="main">
      <PageHero eyebrow="Service" title={service.title} description={service.description}>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Discuss This Service</Button>
          {pricing.map((group) => (
            <Button key={group.id} href={`/pricing#${group.id}`} variant="outline">
              {pricing.length > 1
                ? `Paket ${group.variantLabel ?? group.title}`
                : "Lihat Paket & Harga"}
            </Button>
          ))}
        </div>
      </PageHero>

      {/* Problems we solve */}
      <section className="theme-light section-space">
        <div className="container-acm grid gap-10 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="text-eyebrow text-violet">Problems We Solve</p>
          </Reveal>
          <ul className="space-y-6">
            {service.problems.map((problem, i) => (
              <Reveal key={problem} delay={i * 0.08}>
                <li className="border-b border-line-dark pb-6 font-heading text-2xl font-medium md:text-3xl">
                  {problem}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Scope & deliverables */}
      <section className="section-space">
        <div className="container-acm grid gap-16 md:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-eyebrow text-lime">Scope of Work</p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {service.scope.map((item, i) => (
                <Reveal key={item} delay={i * 0.06}>
                  <li className="border-b border-line pb-4 text-lg">{item}</li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal>
              <p className="text-eyebrow text-lime">Deliverables</p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {service.deliverables.map((item, i) => (
                <Reveal key={item} delay={i * 0.06}>
                  <li className="border-b border-line pb-4 text-lg">{item}</li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Our process */}
      <section className="theme-light section-space">
        <div className="container-acm">
          <Reveal>
            <p className="text-eyebrow text-violet">Our Process</p>
          </Reveal>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <li className="border-t border-charcoal pt-6">
                  <span className="text-eyebrow text-violet">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-heading text-3xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-muted-dark">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ServicePricing groups={pricing} />

      <RelatedProjects
        projects={relatedProjects}
        emptyText="Belum ada proyek terkait layanan ini."
      />

      <CTASection />
    </main>
  );
}