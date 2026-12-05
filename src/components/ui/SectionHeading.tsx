import Reveal from "./Reveal";
import Display from "./Display";
import Eyebrow from "./Eyebrow";

export default function SectionHeading({
  eyebrow,
  lead,
  accent,
  intro,
  align = "left",
  tone = "light",
  size = "md",
}: {
  eyebrow: string;
  lead: string;
  accent?: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </Reveal>

      <Reveal delay={0.07}>
        <Display lead={lead} accent={accent} tone={tone} size={size} className="mt-5" />
      </Reveal>

      {intro && (
        <Reveal delay={0.14}>
          <p
            className={`mt-5 max-w-xl text-[1.02rem] leading-[1.7] ${
              centered ? "mx-auto" : ""
            } ${dark ? "text-on-dark-mute" : "text-ink-soft"}`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
