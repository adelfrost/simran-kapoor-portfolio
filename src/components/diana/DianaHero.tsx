"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { SiteData } from "@/lib/content";

interface DianaHeroProps {
  hero: SiteData["hero"];
}

const SPRING = [0.16, 1, 0.3, 1] as const;

export default function DianaHero({ hero }: DianaHeroProps) {
  const [active, setActive] = useState(0);
  const [sources, setSources] = useState<string[]>(() =>
    hero.videos.map((v) => v.src),
  );

  // Preload videos as blob URLs for instant crossfades; fall back to original src.
  useEffect(() => {
    let cancelled = false;
    const created: string[] = [];

    hero.videos.forEach((video, i) => {
      fetch(video.src)
        .then((res) => {
          if (!res.ok) throw new Error("preload failed");
          return res.blob();
        })
        .then((blob) => {
          if (cancelled) return;
          const url = URL.createObjectURL(blob);
          created.push(url);
          setSources((prev) => {
            const next = [...prev];
            next[i] = url;
            return next;
          });
        })
        .catch(() => {
          /* keep the original src on failure */
        });
    });

    return () => {
      cancelled = true;
      created.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [hero.videos]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-ink">
      {/* Stacked video backgrounds */}
      <div className="absolute inset-0">
        {hero.videos.map((video, i) => (
          <video
            key={video.id}
            src={sources[i]}
            poster={video.poster}
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            aria-hidden
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Legibility overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/45 to-ink/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
      <div className="grain" />

      {/* Content */}
      <div className="relative z-10 max-w-shell mx-auto px-5 md:px-8 h-screen min-h-screen flex flex-col justify-between pt-28 pb-10">
        {/* TOP ROW */}
        <div className="flex justify-between items-start gap-6">
          <span className="text-[10px] tracking-[0.25em] uppercase text-boneDim mt-1">
            Portfolio / 2026
          </span>

          <div className="flex flex-col items-end gap-6">
            {/* Availability */}
            <div className="flex items-center gap-2.5">
              <span className="block w-[7px] h-[7px] rounded-full bg-gold shadow-[0_0_12px] shadow-gold/60 pulse-dot" />
              <span className="text-xs text-bone">{hero.availability.text}</span>
            </div>
            {/* Stats */}
            <div className="flex gap-8">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="text-right">
                  <div className="font-serif text-4xl md:text-5xl text-bone leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-boneDim mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM AREA */}
        <div className="flex flex-col gap-7 md:gap-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SPRING, delay: 0.1 }}
            className="text-xs tracking-[0.2em] uppercase text-gold"
          >
            {hero.eyebrow}
          </motion.span>

          {/* Giant display */}
          <h1 className="font-serif font-semibold text-[clamp(3rem,11vw,9.5rem)] leading-[0.9] tracking-[-0.03em] text-bone">
            {hero.lines.map((line, i) => (
              <span key={`${line.text}-${i}`} className="block overflow-hidden">
                <motion.span
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, ease: SPRING, delay: 0.2 + i * 0.12 }}
                  className={`block ${line.italic ? "italic" : ""} ${
                    line.accent ? "text-gold" : ""
                  }`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Bottom row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SPRING, delay: 0.6 }}
            className="flex flex-wrap items-end justify-between gap-8"
          >
            {/* Tags */}
            <div className="text-xs text-boneDim max-w-md leading-relaxed">
              {hero.tags.join("  ·  ")}
            </div>

            {/* Description + switcher */}
            <div className="hidden md:flex flex-col items-end gap-5 max-w-xs">
              <p className="text-sm text-bone/80 font-light leading-relaxed text-right">
                {hero.description}
              </p>
              <div className="flex flex-col items-end gap-2.5">
                {hero.videos.map((video, i) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`role-link text-xs tracking-wide transition-opacity duration-300 ${
                      i === active
                        ? "text-bone opacity-100"
                        : "text-bone opacity-55 hover:opacity-80"
                    }`}
                  >
                    <span className="text-gold/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>{" "}
                    / {video.label.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mobile switcher */}
          <div className="flex md:hidden flex-wrap gap-x-5 gap-y-2">
            {hero.videos.map((video, i) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActive(i)}
                className={`text-[11px] tracking-wide transition-opacity duration-300 ${
                  i === active ? "text-bone opacity-100" : "text-bone opacity-55"
                }`}
              >
                <span className="text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>{" "}
                / {video.label.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Scroll cue */}
          <div className="flex items-center gap-3 pt-1">
            <span className="text-[10px] uppercase tracking-[0.2em] text-boneDim">
              {hero.scrollLabel}
            </span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="block w-px h-8 bg-gradient-to-b from-boneDim to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
