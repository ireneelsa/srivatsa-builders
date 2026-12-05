"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";
import { Leaf, FileCheck2, Users, Wrench } from "lucide-react";
import { company } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import Display from "@/components/ui/Display";
import Eyebrow from "@/components/ui/Eyebrow";
import MagneticButton from "@/components/ui/MagneticButton";
import { asset } from "@/lib/asset";

const marks = [
  { icon: Users, title: "Three generations", body: "Same family signing since 1987" },
  { icon: FileCheck2, title: "Every approval filed", body: "By our own liaison team" },
  { icon: Leaf, title: "Own site crew", body: "Not a chain of sub-contractors" },
  { icon: Wrench, title: "We answer after handover", body: "Written defect-liability cover" },
];

export default function Legacy() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  /* 6% drift. Anything stronger and the page feels like it is sliding
     out from under the reader. */
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="legacy" className="bg-paper py-section">
      <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
          </Reveal>
          <Reveal delay={0.07}>
            <Display
              lead="One family, three generations,"
              accent="one signature on every contract."
              className="mt-5"
            />
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.75] text-ink-soft">
              {company.nameFull} began in {company.established} with a single
              load-bearing house in {company.city}. Nearly four decades later we
              have delivered hospitals, school campuses, office towers and
              gated communities across {company.state} and Kerala — and the
              family that started it still signs every agreement.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.75] text-ink-soft">
              We are not the largest builder in the district. We are the one
              that still gives you a direct number for the person in charge of
              your site, and still picks up when you call it five years after
              handover.
            </p>
          </Reveal>

          {/* Four marks instead of a second photograph */}
          <Reveal delay={0.26}>
            <ul className="mt-9 grid gap-x-7 gap-y-5 sm:grid-cols-2">
              {marks.map((m) => (
                <li key={m.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-shell text-accent">
                    <m.icon className="h-[1rem] w-[1rem]" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-[0.94rem] font-medium text-ink">
                      {m.title}
                    </span>
                    <span className="mt-0.5 block text-[0.84rem] text-ink-mute">
                      {m.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10">
              <MagneticButton href="#process" variant="outline" cursor="view">
                How we work
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        {/* One image, with the pull-quote sitting on it */}
        <Reveal delay={0.1}>
          <div ref={ref} className="relative aspect-[4/5] overflow-hidden rounded-slab lg:aspect-square">
            <motion.div style={{ y: reduced ? 0 : y }} className="absolute -inset-y-[8%] inset-x-0">
              <Image
                src={asset("/images/about.jpg")}
                alt="Site engineers reviewing drawings on a Srivatsa site"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-noir/92 via-noir/25 to-transparent" />

            <figure className="absolute inset-x-0 bottom-0 p-7 lg:p-9">
              <blockquote className="font-display text-[1.25rem] leading-[1.45] text-on-dark lg:text-[1.45rem]">
                &ldquo;A building outlives the man who built it. That is reason
                enough to do it properly the first time.&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5 text-[0.84rem] text-on-dark-mute">
                <span className="h-px w-7 bg-accent-soft" />
                <span className="font-medium text-on-dark">R. Srinivasan</span>
                Founder, {company.established}
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
