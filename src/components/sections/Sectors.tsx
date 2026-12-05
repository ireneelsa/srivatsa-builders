"use client";

import Image from "next/image";
import {
  Building2,
  HeartPulse,
  GraduationCap,
  Home,
  Building,
  Check,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { sectors } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { asset } from "@/lib/asset";

const icons: Record<string, LucideIcon> = {
  Building2,
  HeartPulse,
  GraduationCap,
  Home,
  Building,
};

/**
 * Five sectors as a uniform icon grid beside one large image, instead of
 * five separate photographs. Four fewer images to generate, and the eye
 * takes all five in at once rather than clicking through them.
 *
 * Everything is visible — no accordion. An earlier version expanded on
 * click, which left the grid ragged with half-empty cells. Uniform cards
 * read as deliberate; staggered ones read as broken.
 */
export default function Sectors() {
  return (
    <section id="sectors" className="slab bg-shell py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="What we build"
          lead="Five kinds of building."
          accent="One standard of work."
          intro="A hospital and a family home have almost nothing in common except the care they need. We have built both for long enough to know the difference."
        />

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-[0.78fr_1.22fr]">
          {/* One image, doing the work of five */}
          <Reveal>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-card lg:min-h-full">
              <Image
                src={asset("/images/what-we-build.jpg")}
                alt="A Srivatsa building under way"
                fill
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-display text-[2.8rem] leading-none text-on-dark">
                  240<span className="text-accent-soft">+</span>
                </p>
                <p className="mt-2.5 max-w-[15rem] text-[0.88rem] leading-snug text-on-dark-mute">
                  Buildings delivered across these five categories since 1987.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Uniform 2 x 3 grid: five sectors plus one call to action */}
          <div className="grid gap-4 sm:grid-cols-2">
            {sectors.map((s, i) => {
              const Icon = icons[s.icon] ?? Building2;
              return (
                <Reveal key={s.id} delay={i * 0.06} className="h-full">
                  <article
                    data-cursor="hover"
                    className="group flex h-full flex-col rounded-card border border-line bg-paper p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-[0_1px_2px_rgba(17,17,16,0.04),0_14px_34px_-18px_rgba(17,17,16,0.22)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-shell-deep text-accent transition-colors duration-500 group-hover:bg-ink group-hover:text-paper">
                        <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.7} />
                      </span>
                      <span className="font-display text-[0.78rem] text-ink-mute">
                        {s.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[1.22rem] leading-tight text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-ink-soft">
                      {s.blurb}
                    </p>

                    <ul className="mt-auto space-y-1.5 pt-5">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-[0.8rem] text-ink-mute"
                        >
                          <Check className="mt-[3px] h-3 w-3 shrink-0 text-accent" strokeWidth={3} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}

            {/* Sixth cell, so the grid closes cleanly */}
            <Reveal delay={0.3} className="h-full">
              <a
                href="#contact"
                data-cursor="view"
                className="group flex h-full flex-col justify-between rounded-card bg-ink p-6 text-on-dark transition-colors duration-500 hover:bg-noir-soft"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line-dark)] text-accent-soft transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.7} />
                </span>
                <span className="mt-8">
                  <span className="block font-display text-[1.22rem] leading-tight">
                    Something not on this list?
                  </span>
                  <span className="mt-2.5 block text-[0.86rem] leading-relaxed text-on-dark-mute">
                    Tell us what it is — we will say honestly whether it is our
                    kind of job.
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
