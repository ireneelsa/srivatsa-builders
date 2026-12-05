import type { ElementType } from "react";

/**
 * The signature headline: roman first half, italic accent second half.
 *
 *   <Display lead="Five kinds of building." accent="One standard of work." />
 *
 * Everything else on this page is black on white, so this is the only
 * place colour appears in large type — which is exactly why it works.
 */
export default function Display({
  lead,
  accent,
  as: Tag = "h2" as ElementType,
  tone = "light",
  size = "md",
  className = "",
}: {
  lead: string;
  accent?: string;
  as?: ElementType;
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "text-[1.65rem] sm:text-[2rem] lg:text-[2.25rem]",
    md: "text-[2rem] sm:text-[2.5rem] lg:text-[3rem]",
    lg: "text-[2.5rem] sm:text-[3.3rem] lg:text-[4rem]",
  };
  return (
    <Tag
      className={`display ${tone === "dark" ? "display--dark text-on-dark" : "text-ink"} ${sizes[size]} ${className}`}
    >
      {lead}
      {accent && (
        <>
          {" "}
          <em>{accent}</em>
        </>
      )}
    </Tag>
  );
}
