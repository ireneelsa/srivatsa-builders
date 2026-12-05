"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";

/**
 * Custom cursor: a small accent dot that trails behind the real pointer,
 * plus a ring that expands and can carry a word ("View", "Drag", "Call").
 *
 * Any element can drive it:
 *   <a data-cursor="view">        -> ring expands, shows "View"
 *   <div data-cursor="drag">      -> shows "Drag"
 *   <button data-cursor="hover">  -> ring expands, no label
 *
 * Only runs on real pointers (not touch) and never under reduced motion,
 * and the native cursor is only hidden once this is actually active.
 */
export default function Cursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const raf = useRef<number>(0);

  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const active = finePointer && !reducedMotion;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 32, mass: 0.42 });
  const ringY = useSpring(y, { stiffness: 320, damping: 32, mass: 0.42 });

  useEffect(() => {
    if (!active) return;
    document.body.classList.add("custom-cursor-on");

    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
      });
      if (!visible) setVisible(true);

      const el = (e.target as HTMLElement)?.closest?.(
        "[data-cursor], a, button, input, textarea, select",
      ) as HTMLElement | null;

      if (!el) {
        setHovering(false);
        setLabel(null);
        return;
      }
      const mode = el.dataset?.cursor;
      setHovering(true);
      setLabel(mode && mode !== "hover" ? mode : null);
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);

    return () => {
      document.body.classList.remove("custom-cursor-on");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      cancelAnimationFrame(raf.current);
    };
  }, [active, visible, x, y]);

  if (!active) return null;

  const ringSize = label ? 76 : hovering ? 52 : 34;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .25s" }}
    >
      {/* Exact-position dot */}
      <motion.div
        className="absolute rounded-full bg-[var(--accent)]"
        style={{ x, y, width: 6, height: 6, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 0 : pressed ? 0.6 : 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Trailing ring */}
      <motion.div
        className="absolute grid place-items-center rounded-full border backdrop-blur-[1px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: "var(--accent)",
          backgroundColor: label ? "var(--accent)" : "transparent",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.85 : 1,
          borderWidth: label ? 0 : 1.4,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      >
        {label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="select-none text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
