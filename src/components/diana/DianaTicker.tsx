interface DianaTickerProps {
  items: string[];
}

export default function DianaTicker({ items }: DianaTickerProps) {
  const sequence = [...items, ...items];
  return (
    <div className="relative w-full bg-ink2 border-y border-white/10 py-4 overflow-hidden">
      <div className="marquee-track">
        {sequence.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="text-[12px] uppercase tracking-[0.18em] text-boneDim">
              {item}
            </span>
            <span className="text-gold mx-6">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
