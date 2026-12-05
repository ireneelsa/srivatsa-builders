import { BadgeCheck } from "lucide-react";
import { credentials } from "@/data/site";

/**
 * Credential chips on a slow marquee. Rendered as type, not logos —
 * partner logos you don't hold a licence for are a real risk on a
 * client site, and a row of quiet chips reads cleaner anyway.
 * Pauses on hover. Duplicated once for a seamless loop.
 */
export default function Certifications() {
  const row = [...credentials, ...credentials];

  return (
    <section
      aria-label="Registrations and memberships"
      className="marquee-wrap overflow-hidden border-y border-line bg-paper py-6"
    >
      <div className="flex w-max animate-marquee items-center gap-3 pl-3">
        {row.map((c, i) => (
          <span key={`${c}-${i}`} className="chip">
            <BadgeCheck className="h-[0.95rem] w-[0.95rem] shrink-0 text-accent" strokeWidth={2} />
            {c}
          </span>
        ))}
      </div>
    </section>
  );
}
