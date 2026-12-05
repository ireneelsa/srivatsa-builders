"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";
import { process } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/**
 * Six numbered steps on a single rail that fills as you scroll.
 * Horizontal on desktop, vertical on mobile. Answers the question every
 * cautious buyer has but rarely asks: what exactly happens after I say
 * yes, and when do I pay?
 */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 70%"],
  });
  const grow = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="bg-paper pb-section">
      <div className="shell">
        <SectionHeading
          eyebrow="How we work"
          lead="Six steps, and you know"
          accent="the cost before step five."
          intro="No builder should be vague about money or dates. This is the exact sequence we follow on every job, whether it is a single house or a hospital block."
        />

        <div ref={ref} className="relative mt-14 lg:mt-20">
          {/* Vertical rail (mobile) */}
          <div className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-px bg-line lg:hidden">
            <motion.div
              className="h-full w-full origin-top bg-ink"
              style={{ scaleY: reduced ? 1 : grow }}
            />
          </div>
          {/* Horizontal rail (desktop) */}
          <div className="absolute left-0 top-[15px] hidden h-px w-full bg-line lg:block">
            <motion.div
              className="h-full w-full origin-left bg-ink"
              style={{ scaleX: reduced ? 1 : grow }}
            />
          </div>

          <ol className="grid gap-9 lg:grid-cols-6 lg:gap-5">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.07} className="relative pl-11 lg:pl-0">
                <span className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-line bg-paper font-display text-[0.78rem] text-ink lg:relative lg:mb-6">
                  {p.step}
                </span>
                <h3 className="font-display text-[1.12rem] leading-tight text-ink lg:text-[1.18rem]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[0.88rem] leading-[1.62] text-ink-mute">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
