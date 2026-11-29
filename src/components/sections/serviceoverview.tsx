import Reveal from "@/components/animations/reveal";
import ServiceCard from "@/components/cards/servicecard";
import Button from "@/components/ui/button";
import { getServices } from "@/lib/content";

export default async function ServicesOverview() {
  const services = await getServices();

  return (
    <section id="services" className="theme-light section-space">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-violet">What We Do</p>
          <h2 className="text-display-md mt-4 max-w-4xl">Services built around your growth.</h2>
        </Reveal>

        <div className="mt-12 grid gap-px md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={service} index={i} tone="light" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Button href="/services" className="!bg-charcoal !text-lime hover:!bg-violet hover:!text-offwhite">
            View All Services
          </Button>
        </Reveal>
      </div>
    </section>
  );
}