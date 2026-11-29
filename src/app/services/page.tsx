import type { Metadata } from "next";
import PageHero from "@/components/sections/pagehero";
import CTASection from "@/components/sections/CTSsection";
import ServiceCard from "@/components/cards/servicecard";
import Reveal from "@/components/animations/reveal";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital marketing, website development, AI content production, videography, branding, dan Meta Ads management.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main id="main">
      <PageHero
        eyebrow="Services"
        title="Six ways we help your business grow."
        description="Layanan kreatif dan teknologi yang dapat dipilih satuan atau dikombinasikan sesuai kebutuhan."
      />
      <section className="container-acm pb-24 md:pb-32">
        <div className="grid gap-px md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={service} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </main>
  );
}