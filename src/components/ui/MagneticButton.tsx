"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";

/**
 * Pill button that leans a few pixels toward the cursor. Capped at 6px —
 * enough to feel alive, not enough to make the target move away from
 * someone with an unsteady hand.
 *
 * Note: the base class list sets `inline-flex`, so passing a `hidden`
 * breakpoint class here is a coin toss (same Tailwind layer, source order
 * decides). Wrap the button in a div and hide that instead.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  size = "md",
  className = "",
  cursor = "hover",
  strength = 6,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "light" | "ghost";
  size?: "sm" | "md";
  className?: string;
  cursor?: string;
  strength?: number;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    mx.set(Math.max(-1, Math.min(1, dx)) * strength);
    my.set(Math.max(-1, Math.min(1, dy)) * strength);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const sizes = {
    sm: "px-5 py-2.5 text-[0.86rem] min-h-[44px]",
    md: "px-7 py-3 text-[0.92rem] min-h-[52px]",
  };

  const styles: Record<string, string> = {
    solid: "bg-ink text-paper hover:bg-noir-soft",
    outline: "border border-line bg-paper text-ink hover:border-ink",
    light: "bg-paper text-ink hover:bg-shell",
    ghost: "border border-[var(--line-dark)] text-on-dark hover:bg-[rgba(246,244,238,0.08)]",
  };

  const shared = {
    ref: ref as never,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    style: { x, y },
    "data-cursor": cursor,
    className: `group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 ${sizes[size]} ${styles[variant]} ${className}`,
  };

  if (href) {
    return (
      <motion.a href={href} {...shared}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button type={type} onClick={onClick} {...shared}>
      {children}
    </motion.button>
  );
}
