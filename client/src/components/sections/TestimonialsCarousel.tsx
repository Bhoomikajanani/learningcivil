'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/mock';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  return (
    <section className="px-4 py-20 lg:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What learners and hiring teams are saying"
          description="Structured mentorship and portfolio-first outcomes make the difference."
        />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((item) => (
              <article key={item.name} className="min-w-0 flex-[0_0_100%] px-2 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]">
                <div className="h-full rounded-2xl border border-border/70 bg-card/75 p-6 shadow-glass backdrop-blur">
                  <Quote className="h-7 w-7 text-primary" />
                  <p className="mt-4 text-sm leading-relaxed text-foreground/80">{item.quote}</p>
                  <p className="mt-6 font-semibold">{item.name}</p>
                  <p className="text-xs text-foreground/62">{item.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/70 transition hover:bg-muted"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/70 transition hover:bg-muted"
            aria-label="Next testimonials"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
