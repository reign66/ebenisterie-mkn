"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

export function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", duration: 30 },
    [Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const handler = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", handler);
    emblaApi.on("reInit", handler);
    return () => {
      emblaApi.off("select", handler);
      emblaApi.off("reInit", handler);
    };
  }, [emblaApi]);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi]
  );

  return (
    <section className="relative bg-[var(--color-cream-200)]/60 py-20 md:py-28 overflow-hidden">
      <div className="container-tight">
        <div className="text-center mb-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood-400)] mb-4">
            Paroles de clients
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-wood-900)]">
            La confiance, bois précieux.
          </h2>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex-[0_0_100%] min-w-0 px-4 md:px-12"
              >
                <figure className="max-w-3xl mx-auto text-center">
                  <Quote className="mx-auto size-8 md:size-10 text-[var(--color-wood-300)]" />
                  <blockquote className="mt-6 font-serif italic text-2xl md:text-4xl leading-snug text-[var(--color-wood-900)] text-balance">
                    « {t.quote} »
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="font-serif text-lg text-[var(--color-wood-800)]">
                      {t.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-ink-muted)] mt-1">
                      {t.context}
                    </p>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Voir le témoignage ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === selectedIndex
                  ? "bg-[var(--color-wood-700)] w-8"
                  : "bg-[var(--color-wood-300)]/60 w-1.5 hover:bg-[var(--color-wood-400)]"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialCarousel;
