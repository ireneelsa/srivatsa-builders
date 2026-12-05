"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import Display from "@/components/ui/Display";
import Eyebrow from "@/components/ui/Eyebrow";

/**
 * SLIDESHOW 2 — text only. The four portraits are gone; a monogram does
 * the same job for free, and AI-generated faces on a testimonial are the
 * fastest way to lose a sceptical buyer anyway.
 *
 * Autoplay at 7s, surrendered permanently the moment anyone touches it.
 * Short rotations are a known barrier for slower readers.
 */
export default function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 28 }, [
    Autoplay({ delay: 7000, stopOnInteraction: true, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section className="slab bg-noir py-section">
      <div className="shell">
        <Reveal>
          <Eyebrow tone="dark">In their words</Eyebrow>
        </Reveal>
        <Reveal delay={0.07}>
          <Display tone="dark" lead="What clients said" accent="afterwards." className="mt-5" />
        </Reveal>

        <div className="mt-12 lg:mt-14">
          <div className="overflow-hidden" ref={emblaRef} data-cursor="drag">
            <div className="flex">
              {testimonials.map((t) => (
                <figure key={t.name} className="min-w-0 shrink-0 grow-0 basis-full">
                  <blockquote className="max-w-4xl font-display text-[1.35rem] leading-[1.42] text-on-dark sm:text-[1.7rem] lg:text-[2.15rem]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-9 flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--line-dark)] font-display text-[0.95rem] text-accent-soft">
                      {t.name
                        .replace(/^(Dr\.|Mrs\.|Mr\.)\s*/, "")
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    <span>
                      <span className="block text-[0.98rem] font-medium text-on-dark">
                        {t.name}
                      </span>
                      <span className="mt-0.5 block text-[0.86rem] text-on-dark-mute">
                        {t.role} · {t.place}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex items-center justify-between border-t border-[var(--line-dark)] pt-7">
              <div className="flex items-center gap-1.5">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    onClick={() => embla?.scrollTo(i)}
                    aria-label={`Show testimonial from ${t.name}`}
                    data-cursor="hover"
                    className="grid h-11 w-11 place-items-center"
                  >
                    <span
                      className={`block h-[2px] rounded-full transition-all duration-400 ${
                        i === selected ? "w-8 bg-accent-soft" : "w-4 bg-[var(--line-dark)]"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => embla?.scrollPrev()}
                  aria-label="Previous testimonial"
                  data-cursor="hover"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line-dark)] text-on-dark transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  <ArrowLeft className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} />
                </button>
                <button
                  onClick={() => embla?.scrollNext()}
                  aria-label="Next testimonial"
                  data-cursor="hover"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line-dark)] text-on-dark transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  <ArrowRight className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
