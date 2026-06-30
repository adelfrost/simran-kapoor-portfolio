import type { SiteData } from "@/lib/content";
import Reveal from "./Reveal";

interface DianaExpertiseProps {
  expertise: SiteData["expertise"];
}

export default function DianaExpertise({ expertise }: DianaExpertiseProps) {
  return (
    <section className="bg-transparent py-28 md:py-36">
      <div className="max-w-shell mx-auto px-5 md:px-8">
        {/* Section label */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gold tracking-wider tabular-nums">
            {expertise.no}
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-boneDim">
            — {expertise.label}
          </span>
          <span className="flex-1 h-px bg-white/10" />
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mt-12">
          <Reveal className="flex-1">
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-bone">
              {expertise.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-boneDim max-w-sm leading-relaxed lg:text-right">
              {expertise.intro}
            </p>
          </Reveal>
        </div>

        {/* Bento grid (hairline gaps) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 mt-14 border border-white/10">
          {expertise.items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08}>
              <div className="group relative h-full bg-ink2/55 hover:bg-ink3/75 backdrop-blur-sm transition-colors duration-500 p-8 overflow-hidden">
                <span className="pointer-events-none absolute top-4 right-5 font-serif text-[5rem] leading-none text-white/[0.06] select-none">
                  {item.no}
                </span>
                <div className="relative">
                  <h3 className="inline-block font-medium text-bone text-lg relative pb-1">
                    {item.title}
                    <span className="absolute left-0 bottom-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                  </h3>
                  <p className="text-sm text-boneDim leading-relaxed mt-2.5 max-w-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
