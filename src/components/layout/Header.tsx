"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { company, nav } from "@/data/site";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setStuck(v > 60));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-paper transition-shadow duration-500 ${
          stuck ? "shadow-[0_1px_0_var(--line),0_10px_30px_-26px_rgba(17,17,16,0.4)]" : ""
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between">
          <a href="#top" data-cursor="hover" className="group flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink">
              <span className="font-display text-[1rem] leading-none text-paper">S</span>
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.2rem] tracking-[-0.015em] text-ink">
                {company.name}
              </span>
              <span className="mt-[3px] block text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-ink-mute">
                Builders &amp; Developers
              </span>
            </span>
          </a>

          {/* Text labels only — no icon-only controls anywhere in this nav */}
          <nav className="hidden items-center gap-7 xl:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="hover"
                className="group relative py-2 text-[0.88rem] text-ink-soft transition-colors hover:text-ink"
              >
                {item.label}
                <span className="absolute -bottom-px left-0 h-px w-0 bg-accent transition-all duration-400 ease-[cubic-bezier(.22,1,.36,1)] group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={company.phoneHref}
              data-cursor="call"
              className="hidden items-center gap-2 text-[0.88rem] font-medium text-ink transition-colors hover:text-accent md:flex"
            >
              <Phone className="h-4 w-4 text-accent" strokeWidth={2} />
              {company.phone}
            </a>
            <div className="hidden sm:block">
              <MagneticButton href="#contact" variant="solid" size="sm" cursor="view">
                Book a Site Visit
              </MagneticButton>
            </div>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              data-cursor="hover"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-shell xl:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[60] bg-noir xl:hidden"
          >
            <div className="shell flex h-[72px] items-center justify-between">
              <span className="font-display text-[1.2rem] text-on-dark">{company.name}</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line-dark)] text-on-dark"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav className="shell mt-4 flex flex-col">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.08, duration: 0.45 }}
                  className="flex items-baseline gap-4 border-b border-[var(--line-dark)] py-5 font-display text-[1.6rem] text-on-dark"
                >
                  <span className="font-sans text-[0.7rem] tracking-widest text-accent-soft">
                    0{i + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="shell mt-8 space-y-3">
              <a
                href={company.phoneHref}
                className="flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-paper font-semibold text-ink"
              >
                <Phone className="h-5 w-5" strokeWidth={2} />
                {company.phone}
              </a>
              <a
                href={company.whatsapp}
                className="flex min-h-[56px] items-center justify-center gap-3 rounded-full border border-[var(--line-dark)] font-semibold text-on-dark"
              >
                Message on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
