import { company } from "@/data/site";

/**
 * Full-bleed announcement strip. Offer on the left, statutory detail on
 * the right. Older buyers look for the RERA number before anything else,
 * so it sits in the first 40px of the page and never moves.
 */
export default function TopBar() {
  return (
    <div className="hidden bg-noir text-on-dark-mute lg:block">
      <div className="shell flex h-10 items-center justify-between text-[0.75rem]">
        <p className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-soft" />
          <span className="text-on-dark">Phase II now open</span>
          <span className="opacity-50">·</span>
          <span>Site visits seven days a week</span>
        </p>
        <p className="flex items-center gap-5 tracking-wide">
          <span>RERA {company.rera}</span>
          <span className="opacity-40">|</span>
          <span>Site office open 9 am to 6:30 pm</span>
        </p>
      </div>
    </div>
  );
}
