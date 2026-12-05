export default function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span className={`eyebrow ${tone === "dark" ? "eyebrow--dark" : ""} ${className}`}>
      {children}
    </span>
  );
}
