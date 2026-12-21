/** Small tracked label with a 32px line in front of it. */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.6875rem] font-extrabold tracking-[0.22em] uppercase sm:text-xs ${
        tone === "dark" ? "text-red-500" : "text-red-600"
      } ${className}`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}
