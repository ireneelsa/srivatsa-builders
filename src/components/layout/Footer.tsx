import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { company, nav, sectors } from "@/data/site";
import Year from "@/components/ui/Year";

export default function Footer() {
  return (
    <footer className="slab mb-3 bg-noir text-on-dark-mute lg:mb-4">
      <div className="shell grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-8 lg:py-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-paper">
              <span className="font-display text-[1rem] leading-none text-ink">S</span>
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.2rem] text-on-dark">{company.name}</span>
              <span className="mt-[3px] block text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                Builders &amp; Developers
              </span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-[0.9rem] leading-relaxed">
            {company.tagline}. Commercial, healthcare, educational and
            residential construction across {company.state}.
          </p>
          <p className="mt-5 text-[0.76rem] leading-relaxed text-on-dark-mute/65">
            RERA: {company.rera}
            <br />
            GSTIN: {company.gst}
          </p>
        </div>

        <nav>
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} data-cursor="hover" className="text-[0.9rem] transition-colors hover:text-on-dark">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav>
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            We build
          </h3>
          <ul className="mt-4 space-y-2.5">
            {sectors.map((s) => (
              <li key={s.id}>
                <a href="#sectors" data-cursor="hover" className="text-[0.9rem] transition-colors hover:text-on-dark">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            Reach us
          </h3>
          <ul className="mt-4 space-y-3.5 text-[0.9rem]">
            <li className="flex items-start gap-3">
              <Phone className="mt-1 h-[0.95rem] w-[0.95rem] shrink-0 text-accent-soft" strokeWidth={1.8} />
              <a href={company.phoneHref} className="font-medium text-on-dark hover:text-accent-soft">
                {company.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 h-[0.95rem] w-[0.95rem] shrink-0 text-accent-soft" strokeWidth={1.8} />
              <a href={`mailto:${company.email}`} className="hover:text-on-dark">{company.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-[0.95rem] w-[0.95rem] shrink-0 text-accent-soft" strokeWidth={1.8} />
              <span className="leading-relaxed">{company.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line-dark)]">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-[0.8rem] sm:flex-row">
          <p suppressHydrationWarning>
            © <Year fallback={2026} /> {company.nameFull}. All rights reserved.
          </p>
          <a href="#top" data-cursor="hover" className="group flex items-center gap-2.5 transition-colors hover:text-on-dark">
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line-dark)] transition-colors duration-400 group-hover:bg-paper group-hover:text-ink">
              <ArrowUp className="h-[0.9rem] w-[0.9rem] transition-transform duration-400 group-hover:-translate-y-0.5" strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
