"use client";

import Image from "next/image";
import { Phone, Play, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { company, stats } from "@/data/site";
import Counter from "@/components/ui/Counter";
import MagneticButton from "@/components/ui/MagneticButton";
import Display from "@/components/ui/Display";
import { asset } from "@/lib/asset";

/* ------------------------------------------------------------------
   PLACEHOLDER HERO — still yours to redo, but now in the right shape:
   one rounded image slab, headline over it, a floating white facts card,
   and a dark stats bar overlapping the bottom edge.
   Image slot: /public/images/hero.jpg (16:9)

   On mobile the content sits in flow and sets the height; a fixed
   aspect ratio clipped the headline at 390px.
   ------------------------------------------------------------------ */
const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="pb-4 pt-3 lg:pb-8">
      <div className="shell">
        <div className="relative">
          <div className="relative overflow-hidden rounded-slab sm:aspect-[16/11] lg:aspect-[16/9]">
            <Image
              src={asset("/images/hero.jpg")}
              alt="A completed Srivatsa development"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* Two scrims, not one. The single diagonal gradient left the body
                copy sitting on the brightest part of the facade at roughly 2:1
                contrast. Horizontal ramp carries the text column, the vertical
                one seats the stats bar. */}
            <div className="absolute inset-0 bg-gradient-to-r from-noir/92 via-noir/58 to-noir/12" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/55 via-transparent to-noir/22" />

            <div className="relative flex flex-col p-6 pb-10 pt-28 sm:absolute sm:inset-0 sm:justify-center sm:p-10 lg:p-14">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="chip chip--dark w-fit backdrop-blur-sm"
              >
                Est. {company.established} · {company.city}
              </motion.span>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease }}
                className="mt-6 max-w-2xl"
              >
                <Display
                  as="h1"
                  tone="dark"
                  size="lg"
                  lead="We build what a city"
                  accent="actually runs on."
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.2, ease }}
                className="mt-6 max-w-lg text-[1rem] leading-[1.7] text-on-dark/88 lg:text-[1.05rem]"
              >
                Hospitals, schools, offices, homes and apartments across{" "}
                {company.state} — delivered on the date we promised, for the
                amount we quoted, for nearly four decades.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.3, ease }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <MagneticButton href="#projects" variant="light" cursor="view">
                  Explore Our Work
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </MagneticButton>
                <MagneticButton href={company.phoneHref} variant="ghost" cursor="call">
                  <Phone className="h-4 w-4" strokeWidth={2} />
                  {company.phone}
                </MagneticButton>
              </motion.div>
            </div>

            {/* Floating facts card — the trust anchor, straight off a
                developer's price card */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease }}
              className="lift-strong absolute right-6 top-1/2 hidden w-[17rem] -translate-y-1/2 rounded-card bg-paper p-6 xl:block"
            >
              <p className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Currently building
              </p>
              <p className="mt-3 font-display text-[2.4rem] leading-none text-ink">
                3 <span className="text-[1.1rem] text-ink-mute">sites</span>
              </p>
              <p className="mt-1.5 text-[0.84rem] text-ink-soft">
                Across Coimbatore and Pollachi
              </p>

              <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.84rem]">
                <div className="flex justify-between">
                  <dt className="text-ink-mute">Earliest handover</dt>
                  <dd className="font-medium text-ink">Aug 2027</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-mute">Site visits</dt>
                  <dd className="font-medium text-ink">Mon – Sat</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-mute">RERA</dt>
                  <dd className="font-medium text-ink">Registered</dd>
                </div>
              </dl>

              <MagneticButton
                href="#ongoing"
                variant="solid"
                size="sm"
                cursor="view"
                className="mt-6 flex w-full"
              >
                <Play className="h-3.5 w-3.5" strokeWidth={2.4} />
                See live progress
              </MagneticButton>
            </motion.aside>
          </div>

          {/* Stats bar, overlapping the image's bottom edge from sm up */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="relative z-10 mx-auto mt-4 grid w-full grid-cols-2 gap-px overflow-hidden rounded-card bg-[var(--line-dark)] sm:-mt-8 sm:w-[calc(100%-3rem)] lg:-mt-12 lg:w-[calc(100%-6rem)] lg:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-noir px-6 py-7 lg:px-8 lg:py-8">
                <p className="font-display text-[1.9rem] leading-none text-on-dark lg:text-[2.3rem]">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[0.86rem] font-medium leading-snug text-on-dark">
                  {s.label}
                </p>
                <p className="mt-1 text-[0.76rem] text-on-dark-mute">{s.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
