/** Ordanav mark: a score ring three-quarters drawn. */
export function OrdanavMark({ size = 28, tone = "ink", className }: { size?: number; tone?: "ink" | "paper"; className?: string }) {
  const track = tone === "ink" ? "#d5dce2" : "rgb(255 255 255 / 0.2)";
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true" className={className}>
      <circle cx="15" cy="15" r="11" fill="none" stroke={track} strokeWidth="4" />
      <circle cx="15" cy="15" r="11" fill="none" stroke="var(--color-signal)" strokeWidth="4" strokeLinecap="round" strokeDasharray="50 69" transform="rotate(-90 15 15)" />
    </svg>
  );
}

export function OrdanavWordmark({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <span className="flex items-center gap-2.5">
      <OrdanavMark tone={tone} />
      <span className="font-display text-[21px] font-extrabold tracking-[-0.02em]">Ordanav</span>
    </span>
  );
}
