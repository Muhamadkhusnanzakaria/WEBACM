"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import type { Testimonial } from "@/types";

export default function TestimonialsSlider({ items }: { items: Testimonial[] }) {
  return (
    <Swiper
      modules={[A11y, Keyboard]}
      keyboard={{ enabled: true }}
      spaceBetween={24}
      slidesPerView={1.1}
      breakpoints={{ 768: { slidesPerView: 2.2 }, 1280: { slidesPerView: 3 } }}
      className="!overflow-visible"
    >
      {items.map((t) => (
        <SwiperSlide key={`${t.name}-${t.company}`} className="!h-auto">
          <figure className="flex h-full flex-col justify-between border border-line p-8">
            <blockquote className="font-heading text-xl leading-snug md:text-2xl">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 text-sm text-muted">
              <span className="block font-heading text-base text-offwhite">{t.name}</span>
              {t.role}, {t.company}
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}