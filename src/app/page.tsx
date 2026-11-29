import Preloader from "@/components/animations/preloader";
import Marquee from "@/components/animations/marquee";
import Hero from "@/components/sections/hero";
import Introduction from "@/components/sections/introduction";
import ServicesOverview from "@/components/sections/serviceoverview";
import SelectedWorks from "@/components/sections/selectedwokrs";
import WhyAcm from "@/components/sections/whyACM";
import ProcessSection from "@/components/sections/processsection";
import Testimonials from "@/components/sections/testimonial";
import CTASection from "@/components/sections/CTSsection";
import JsonLd from "@/components/seo/JsonLD";
import { marqueeItems } from "@/data/home";
import { getProjects, getServices } from "@/lib/content";
import { organizationSchema } from "@/lib/schema";

export default async function Home() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);

  return (
    <>
      <JsonLd data={organizationSchema()} />
      <Preloader />
      <main id="main">
        <Hero />
        <Marquee items={marqueeItems} />
        <Introduction serviceCount={services.length} />
        <ServicesOverview />
        {projects.length > 0 && <SelectedWorks projects={projects} />}
        <WhyAcm />
        <ProcessSection />
        <Testimonials />
        <CTASection />
      </main>
    </>
  );
}