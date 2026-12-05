"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { MapPin } from "lucide-react";
import { ongoing } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

/**
 * Live sites — now with no photographs at all. The numbers are the
 * story: a percentage, a stage, a handover date. Three fewer images
 * to generate, and it reads more like a progress report than a brochure.
 */
function Bar({ value, dark = false }: { value: number; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div
      ref={ref}
      className={`h-1.5 w-full overflow-hidden rounded-full ${dark ? "bg-[var(--line-dark)]" : "bg-shell-deep"}`}
    >
      <motion.div
        className={`h-full rounded-full ${dark ? "bg-accent-soft" : "bg-ink"}`}
        initial={{ width: 0 }}
        animate={inView ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
      />
    </div>
  );
}

export default function Ongoing() {
  const avg = Math.round(ongoing.reduce((a, o) => a + o.progress, 0) / ongoing.length);

  return (
    <section id="ongoing" className="bg-paper py-section">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading
            eyebrow="Under construction now"
            lead="Three sites running today."
            accent="Come and see any of them."
            intro="Progress updated monthly. Walk in on any working day between 9 and 5 — no appointment needed, no sales person attached to you."
          />

          {/* Summary card, lifted straight from a developer's progress panel */}
          <Reveal delay={0.14}>
            <div className="rounded-card bg-noir p-7 lg:p-8">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-[3rem] leading-none text-on-dark">
                  {avg}
                  <span className="text-accent-soft">%</span>
                </p>
                <p className="text-right text-[0.78rem] leading-snug text-on-dark-mute">
                  Average completion
                  <br />
                  across live sites
                </p>
              </div>
              <div className="mt-5">
                <Bar value={avg} dark />
              </div>
              <p className="mt-5 text-[0.84rem] leading-relaxed text-on-dark-mute">
                Every site photographed and reported to owners weekly on WhatsApp.
              </p>
              <div className="mt-6">
                <MagneticButton href="#contact" variant="light" size="sm" cursor="view" className="w-full">
                  Book a site visit
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Three rows, not three cards with stock photos */}
        <div className="mt-12 overflow-hidden rounded-card border border-line lg:mt-14">
          {ongoing.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08}>
              <article
                data-cursor="view"
                className={`group grid items-center gap-5 p-6 transition-colors duration-400 hover:bg-shell lg:grid-cols-[1.2fr_1fr_1.3fr_auto] lg:gap-8 lg:p-7 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <div>
                  <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-accent">
                    {o.type}
                  </p>
                  <h3 className="mt-2 font-display text-[1.25rem] leading-tight text-ink">
                    {o.title}
                  </h3>
                </div>

                <p className="flex items-center gap-2 text-[0.86rem] text-ink-mute">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.8} />
                  {o.location}
                </p>

                <div>
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <span className="text-[0.84rem] text-ink-soft">{o.status}</span>
                    <span className="font-display text-[1.05rem] tabular-nums text-ink">
                      {o.progress}%
                    </span>
                  </div>
                  <Bar value={o.progress} />
                </div>

                <p className="whitespace-nowrap rounded-full bg-shell px-4 py-2 text-[0.78rem] font-medium text-ink-soft">
                  {o.handover}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
