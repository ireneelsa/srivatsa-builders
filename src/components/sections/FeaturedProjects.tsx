"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { projects } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { asset } from "@/lib/asset";

const featured = projects.filter((p) => p.featured);
const alsoBuilt = projects.filter((p) => !p.featured);

/**
 * SLIDESHOW 1 — three photographed projects, plus the rest as text rows.
 * Cut from five images to three without losing a single project: the
 * other two still appear, just as a compact list underneath.
 *
 * Drag, arrows and keyboard. No autoplay — a moving carousel steals
 * reading time, and this block carries the real selling detail.
 */
export default function FeaturedProjects() {
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "start",
    duration: 26,
  });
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

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") embla?.scrollPrev();
    if (e.key === "ArrowRight") embla?.scrollNext();
  };

  const active = featured[selected] ?? featured[0];

  return (
    <section id="projects" className="slab mt-4 bg-noir py-section lg:mt-6">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            eyebrow="Completed work"
            lead="Buildings you can go"
            accent="and stand inside today."
            intro="Every project here is finished, occupied and open to a site visit. Tell us which one you want to see and we will arrange it."
          />

          <Reveal delay={0.18}>
            <div className="flex items-center gap-4">
              <span className="font-display text-[1rem] tabular-nums text-on-dark-mute">
                <span className="text-accent-soft">
                  {String(selected + 1).padStart(2, "0")}
                </span>
                {" / "}
                {String(featured.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => embla?.scrollPrev()}
                  aria-label="Previous project"
                  data-cursor="hover"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line-dark)] text-on-dark transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  <ArrowLeft className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} />
                </button>
                <button
                  onClick={() => embla?.scrollNext()}
                  aria-label="Next project"
                  data-cursor="hover"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line-dark)] text-on-dark transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  <ArrowRight className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Track. The gutter lives on the viewport, not the track —
            Embla subtracts track padding and clips the first slide. */}
        <div
          className="mt-12 lg:mt-14"
          role="region"
          aria-roledescription="carousel"
          aria-label="Completed projects"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <div className="overflow-hidden" ref={emblaRef} data-cursor="drag">
            <div className="flex">
              {featured.map((p, i) => (
                <div
                  key={p.title}
                  className="min-w-0 shrink-0 grow-0 basis-[88%] pr-4 sm:basis-[62%] lg:basis-[46%] lg:pr-5"
                >
                  <motion.article
                    animate={{ opacity: i === selected ? 1 : 0.4 }}
                    transition={{ duration: 0.45 }}
                    className="group"
                  >
                    <div className="relative aspect-[5/4] overflow-hidden rounded-card">
                      <Image
                        src={asset(p.image!)}
                        alt={p.title}
                        fill
                        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 62vw, 44vw"
                        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-paper/92 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-ink backdrop-blur-sm">
                        {p.category}
                      </span>
                    </div>
                    <div className="pt-5">
                      <h3 className="font-display text-[1.3rem] leading-tight text-on-dark">
                        {p.title}
                      </h3>
                      <p className="mt-2 flex items-center gap-2 text-[0.84rem] text-on-dark-mute">
                        <MapPin className="h-[0.9rem] w-[0.9rem] text-accent-soft" strokeWidth={1.8} />
                        {p.location} · {p.year}
                      </p>
                    </div>
                  </motion.article>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detail for the selected slide, held in one stable place */}
        <div className="mt-12 border-t border-[var(--line-dark)] pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-7 lg:grid-cols-[1.5fr_1fr] lg:gap-14"
            >
              <p className="max-w-2xl text-[1rem] leading-[1.75] text-on-dark-mute">
                {active.description}
              </p>
              <dl className="flex gap-10 self-start">
                <div>
                  <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                    Scale
                  </dt>
                  <dd className="mt-2 text-[0.94rem] text-on-dark">{active.scale}</dd>
                </div>
                <div>
                  <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                    Completed
                  </dt>
                  <dd className="mt-2 text-[0.94rem] text-on-dark">{active.year}</dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The two projects that don't carry a photograph still get listed */}
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-card border border-[var(--line-dark)] p-6 lg:p-7">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-accent-soft">
              Also delivered
            </p>
            <ul className="mt-5 divide-y divide-[var(--line-dark)]">
              {alsoBuilt.map((p) => (
                <li
                  key={p.title}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="font-display text-[1.08rem] text-on-dark">
                    {p.title}
                  </span>
                  <span className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.82rem] text-on-dark-mute">
                    <span>{p.category}</span>
                    <span>{p.location}</span>
                    <span>{p.scale}</span>
                    <span className="text-accent-soft">{p.year}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
