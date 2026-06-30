"use client";

import { motion } from "framer-motion";
import type { SiteData } from "@/lib/content";
import Reveal from "./Reveal";

interface DianaAboutProps {
  about: SiteData["about"];
}

const SPRING = [0.16, 1, 0.3, 1] as const;

export default function DianaAbout({ about }: DianaAboutProps) {
  return (
    <section id="about" className="relative bg-ink py-28 md:py-36">
      <div className="max-w-shell mx-auto px-5 md:px-8">
        {/* Section label */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gold tracking-wider tabular-nums">
            {about.no}
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-boneDim">
            — {about.label}
          </span>
          <span className="flex-1 h-px bg-white/10" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mt-12">
          {/* LEFT — portrait */}
          <div className="lg:col-span-5">
            <Reveal>
              <figure className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={about.portrait}
                  alt="Diana Ramirez"
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ animation: "kenburns 18s ease-in-out infinite alternate" }}
                />
                {/* gold corner brackets */}
                <span className="pointer-events-none absolute top-4 left-4 w-10 h-10 border-t border-l border-gold/60" />
                <span className="pointer-events-none absolute bottom-4 right-4 w-10 h-10 border-b border-r border-gold/60" />
                <span className="pointer-events-none absolute inset-3 border border-gold/15" />
              </figure>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-serif italic text-xl text-bone/80 leading-snug mt-7">
                {about.lead}
              </p>
            </Reveal>
          </div>

          {/* RIGHT — story */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-bone">
                {about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <blockquote className="border-l-2 border-gold pl-5 mt-8 font-serif italic text-lg text-bone/85 leading-relaxed">
                {about.quote}
              </blockquote>
            </Reveal>

            <div className="mt-12">
              {about.timeline.map((item, i) => (
                <Reveal
                  key={item.id}
                  delay={i * 0.12}
                  className={
                    i > 0 ? "border-t border-white/10 pt-8 mt-8" : ""
                  }
                >
                  <div>
                    <div className="text-xs tracking-wider text-gold tabular-nums">
                      {item.period}
                    </div>
                    <div className="font-medium text-bone mt-1">{item.role}</div>
                    <div className="text-sm text-gold/80">{item.company}</div>
                    <p className="text-sm text-boneDim leading-relaxed mt-1.5 max-w-xl">
                      {item.description}
                    </p>
                    {item.highlight && (
                      <p className="text-xs text-boneDim/70 mt-1.5 leading-relaxed">
                        {item.highlight}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* faint motion accent to satisfy unused import guard / depth */}
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: SPRING }}
        className="absolute left-0 bottom-0 h-px w-full origin-left bg-gradient-to-r from-gold/0 via-gold/15 to-gold/0"
      />
    </section>
  );
}
