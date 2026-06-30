import type { SiteData } from "@/lib/content";
import Reveal from "./Reveal";

interface DianaPartnershipsProps {
  partnerships: SiteData["partnerships"];
}

export default function DianaPartnerships({
  partnerships,
}: DianaPartnershipsProps) {
  return (
    <section id="partnerships" className="bg-transparent py-28 md:py-36">
      <div className="max-w-shell mx-auto px-5 md:px-8">
        {/* Section label */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gold tracking-wider tabular-nums">
            {partnerships.no}
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-boneDim">
            — {partnerships.label}
          </span>
          <span className="flex-1 h-px bg-white/10" />
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mt-12">
          <Reveal className="flex-1">
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-bone">
              {partnerships.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-boneDim max-w-sm leading-relaxed lg:text-right">
              {partnerships.intro}
            </p>
          </Reveal>
        </div>

        {/* Groups */}
        <div className="grid lg:grid-cols-2 gap-16 mt-14">
          {partnerships.groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-boneDim mb-2">
                {group.category}
              </h3>
              <div>
                {group.partners.map((partner, i) => (
                  <Reveal key={partner.name} delay={i * 0.05}>
                    <a
                      href="#contact"
                      className="flex justify-between items-start gap-4 py-4 border-b border-white/10 group hover:px-2 transition-all duration-300"
                    >
                      <div>
                        <div className="font-medium text-bone text-lg group-hover:text-gold transition-colors duration-300">
                          {partner.name}
                        </div>
                        <p className="text-xs text-boneDim mt-1 max-w-md leading-relaxed">
                          {partner.note}
                        </p>
                      </div>
                      <span className="text-boneDim group-hover:text-gold transition-colors duration-300 shrink-0">
                        ↗
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
