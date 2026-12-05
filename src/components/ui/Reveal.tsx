"use client";

import { motion } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "article";
  once?: boolean;
};

/**
 * Scroll reveal. 22px rise + fade over 0.7s — restrained on purpose.
 * Big slides and springy overshoot make content feel unstable to an
 * older reader.
 *
 * Reads reduced-motion through useMediaQuery (useSyncExternalStore) and
 * NOT motion's useReducedMotion: that one returns null on the server and
 * a boolean on the client, so branching on it rendered two different
 * trees and threw a hydration error.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
  as = "div",
  once = true,
}: Props) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const MotionTag = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
