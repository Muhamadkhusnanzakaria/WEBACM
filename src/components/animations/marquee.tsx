interface MarqueeProps {
  items: string[];
}

export default function Marquee({ items }: MarqueeProps) {
  // Dua grup identik; track bergeser -50% agar loop mulus
  const group = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden bg-lime py-5 text-charcoal md:py-7"
    >
      <div className="marquee-track">
        {[0, 1].map((g) => (
          <div key={g} className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12">
            {group.map((item, i) => (
              <div key={`${g}-${i}`} className="flex items-center gap-8 md:gap-12">
                <span className="whitespace-nowrap font-heading text-3xl font-bold uppercase tracking-tight md:text-5xl">
                  {item}
                </span>
                <span className="size-3 rounded-full bg-charcoal md:size-4" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}