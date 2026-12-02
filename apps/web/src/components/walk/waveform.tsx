export function Waveform({ level }: { level: number }) {
  const bars = [0.3, 0.6, 0.9, 0.5, 0.8, 1, 0.55, 0.85, 0.4, 0.7, 0.25, 0.45];
  return (
    <div aria-hidden="true" className="flex h-7 items-center gap-[3px]">
      {bars.map((b, i) => (
        <span
          key={i}
          className="h-7 w-[3px] origin-center rounded-full bg-ink transition-transform duration-75"
          style={{ transform: `scaleY(${Math.max(0.15, b * level)})` }}
        />
      ))}
    </div>
  );
}
