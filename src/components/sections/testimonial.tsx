import Reveal from "@/components/animations/reveal";
import TestimonialsSlider from "@/components/sections/testimonialslider";
import { getTestimonials } from "@/lib/content";

export default async function Testimonials() {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section-space overflow-hidden">
      <div className="container-acm">
        <Reveal>
          <p className="text-eyebrow text-lime">Client Testimonials</p>
          <h2 className="text-display-md mt-4 max-w-4xl">What our clients say.</h2>
        </Reveal>

        <div className="mt-12">
          <TestimonialsSlider items={testimonials} />
        </div>
      </div>
    </section>
  );
}