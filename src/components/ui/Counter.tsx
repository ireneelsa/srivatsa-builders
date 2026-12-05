"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Counter({
  value,
  suffix = "",
  decimals,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const places = decimals ?? (Number.isInteger(value) ? 0 : 1);
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const duration = 1700;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo — fast, then settles. Reads as counting up and landing.
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setAnimated(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduced]);

  /* Derived, not stored. `reduced` is false on the first (server-matched)
     render and can flip to true immediately after — deriving here means the
     number lands on its final value either way, with no setState in an
     effect and no hydration mismatch. */
  const shown = reduced ? value : animated;

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toFixed(places)}
      {suffix}
    </span>
  );
}
