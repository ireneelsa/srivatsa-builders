"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";
import {
  ShieldCheck,
  FileCheck2,
  IndianRupee,
  HardHat,
  CalendarCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { differentiators } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  ShieldCheck,
  FileCheck2,
  IndianRupee,
  HardHat,
  CalendarCheck,
  Wrench,
};

/** Tilts ~3 degrees toward the cursor. Capped low — a steep 3D tilt
 *  reads as a glitch to someone not expecting it. */
function TiltCard({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 22 });
  const sy = useSpring(py, { stiffness: 200, damping: 22 });
  const rotateX = useTransform(sy, [0, 1], [3, -3]);
  const rotateY = useTransform(sx, [0, 1], [-3, 3]);

  const move = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <Reveal delay={index * 0.06}>
      <motion.div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={reset}
        data-cursor="hover"
        style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
        className="group h-full rounded-card border border-line bg-paper p-7 transition-colors duration-500 hover:border-ink/18"
      >
        {children}
      </motion.div>
    </Reveal>
  );
}

export default function WhyUs() {
  return (
    <section className="slab bg-shell py-section">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Why people choose us"
          lead="The six things"
          accent="our clients tell us mattered."
          intro="Not awards. These are the answers we get when we ask a client, two years after handover, why they picked us."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {differentiators.map((d, i) => {
            const Icon = icons[d.icon] ?? ShieldCheck;
            return (
              <TiltCard key={d.title} index={i}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-shell-deep text-accent transition-colors duration-500 group-hover:bg-ink group-hover:text-paper">
                  <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.7} />
                </span>
                <h3 className="mt-6 font-display text-[1.2rem] leading-tight text-ink">
                  {d.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-[1.65] text-ink-soft">
                  {d.body}
                </p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
