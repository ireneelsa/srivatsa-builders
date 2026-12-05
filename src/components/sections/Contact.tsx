"use client";

import Image from "next/image";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Check, MessageCircle } from "lucide-react";
import { company, sectors } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import Display from "@/components/ui/Display";
import Eyebrow from "@/components/ui/Eyebrow";
import MagneticButton from "@/components/ui/MagneticButton";
import { asset } from "@/lib/asset";

const field =
  "w-full rounded-[10px] border border-line bg-paper px-3.5 py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-ink-mute/60 focus:border-ink min-h-[48px]";
const label = "block text-[0.78rem] font-medium text-ink-soft mb-1.5";

const promises = [
  "An engineer calls you back, not a call centre",
  "A frank answer on budget and timeline before anything is signed",
  "Site visits any working day, no appointment needed",
];

/**
 * Closing section: one image slab, the form floating on it as a white
 * card, and the office details underneath on white. The form is the
 * only one on the page — six fields, large targets, plain labels, and
 * the phone number stays visible so nobody is forced through it.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: wire to your endpoint (Resend / Formspree / API route).
    setSent(true);
  };

  return (
    <section id="contact" className="bg-paper pb-4 pt-section lg:pb-6">
      <div className="shell">
        <div className="relative overflow-hidden rounded-slab">
          <Image src={asset("/images/cta.jpg")} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-noir/82" />

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-16 lg:p-14">
            <div>
              <Reveal>
                <Eyebrow tone="dark">Book a visit</Eyebrow>
              </Reveal>
              <Reveal delay={0.07}>
                <Display
                  tone="dark"
                  lead="Have a plot, a plan,"
                  accent="or just a rough idea?"
                  className="mt-5"
                />
              </Reveal>
              <Reveal delay={0.14}>
                <ul className="mt-8 space-y-3.5">
                  {promises.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[0.95rem] text-on-dark-mute">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft/20">
                        <Check className="h-3 w-3 text-accent-soft" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <MagneticButton href={company.phoneHref} variant="light" cursor="call">
                    <Phone className="h-4 w-4" strokeWidth={2} />
                    {company.phone}
                  </MagneticButton>
                  <MagneticButton href={company.whatsapp} variant="ghost" cursor="hover">
                    <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    WhatsApp
                  </MagneticButton>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="lift-strong rounded-card bg-paper p-6 lg:p-7">
                {sent ? (
                  <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-paper">
                      <Check className="h-7 w-7" strokeWidth={2.5} />
                    </span>
                    <h3 className="mt-6 font-display text-[1.4rem] text-ink">
                      Thank you — we have it.
                    </h3>
                    <p className="mt-2.5 max-w-xs text-[0.92rem] leading-relaxed text-ink-soft">
                      One of our engineers will call you within one working day.
                      If it is urgent, please call {company.phone}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit}>
                    <p className="font-display text-[1.3rem] leading-tight text-ink">
                      Tell us what you want to build
                    </p>
                    <p className="mt-1.5 text-[0.82rem] text-ink-mute">
                      We call back within one working day.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className={label} htmlFor="name">Your name</label>
                        <input id="name" name="name" required className={field} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={label} htmlFor="phone">Phone number</label>
                        <input id="phone" name="phone" type="tel" required inputMode="tel" className={field} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={label} htmlFor="email">
                          Email <span className="font-normal text-ink-mute">(optional)</span>
                        </label>
                        <input id="email" name="email" type="email" className={field} />
                      </div>
                      <div>
                        <label className={label} htmlFor="type">What to build</label>
                        <select id="type" name="type" className={field} defaultValue="">
                          <option value="" disabled>Please choose</option>
                          {sectors.map((s) => (
                            <option key={s.id} value={s.id}>{s.title}</option>
                          ))}
                          <option value="other">Something else</option>
                        </select>
                      </div>
                      <div>
                        <label className={label} htmlFor="place">Where is the site?</label>
                        <input id="place" name="place" placeholder="Area and city" className={field} />
                      </div>

                      <div className="sm:col-span-2">
                        <MagneticButton type="submit" variant="solid" cursor="hover" className="w-full">
                          Send enquiry
                        </MagneticButton>
                        <p className="mt-3 text-center text-[0.78rem] text-ink-mute">
                          We never share your number with anyone else.
                        </p>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Office details on white, underneath */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr_1.3fr] lg:gap-10">
          <Reveal>
            <ul className="space-y-6">
              <li className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-accent" strokeWidth={1.8} />
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">Office</p>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink">{company.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-accent" strokeWidth={1.8} />
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">Hours</p>
                  <p className="mt-1.5 text-[0.95rem] text-ink">Monday – Saturday, 9:00 am – 6:30 pm</p>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="space-y-6">
              <li className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-accent" strokeWidth={1.8} />
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">Phone</p>
                  <a href={company.phoneHref} className="mt-1.5 block font-display text-[1.3rem] text-ink hover:text-accent">
                    {company.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-accent" strokeWidth={1.8} />
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">Email</p>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-1.5 block text-[0.95rem] text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                  >
                    {company.email}
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="h-[220px] w-full overflow-hidden rounded-card border border-line">
              <iframe
                src={company.mapsEmbed}
                title="Office location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
