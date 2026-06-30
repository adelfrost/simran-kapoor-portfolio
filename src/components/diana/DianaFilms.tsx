"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SiteData, CampaignFilm } from "@/lib/content";
import Reveal from "./Reveal";

interface DianaFilmsProps {
  films: SiteData["films"];
}

const SPRING = [0.16, 1, 0.3, 1] as const;

function getYouTubeId(url: string): string {
  // Handles watch?v=, youtu.be/, embed/ forms.
  const patterns = [
    /[?&]v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /embed\/([\w-]{11})/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return "";
}

export default function DianaFilms({ films }: DianaFilmsProps) {
  const [activeFilm, setActiveFilm] = useState<CampaignFilm | null>(null);

  const close = useCallback(() => setActiveFilm(null), []);

  useEffect(() => {
    if (!activeFilm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeFilm, close]);

  const embedId = activeFilm ? getYouTubeId(activeFilm.youtube) : "";

  return (
    <section id="films" className="bg-transparent py-28 md:py-36">
      <div className="max-w-shell mx-auto px-5 md:px-8">
        {/* Section label */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gold tracking-wider tabular-nums">
            {films.no}
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-boneDim">
            — {films.label}
          </span>
          <span className="flex-1 h-px bg-white/10" />
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mt-12">
          <Reveal className="flex-1">
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-bone">
              {films.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-boneDim max-w-sm leading-relaxed lg:text-right">
              {films.intro}
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {films.items.map((film, i) => (
            <Reveal key={film.id} delay={(i % 4) * 0.06}>
              <button
                type="button"
                onClick={() => setActiveFilm(film)}
                className="group block w-full text-left"
              >
                <div className="relative aspect-video overflow-hidden rounded-sm bg-ink">
                  <img
                    src={film.poster}
                    alt={film.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  {/* Play glyph */}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex items-center justify-center w-14 h-14 rounded-full border border-bone/60 backdrop-blur-sm bg-ink/30 text-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:border-gold group-hover:text-gold">
                      <span className="ml-0.5 text-sm">▶</span>
                    </span>
                  </span>
                </div>
                <h3 className="font-medium text-bone mt-3 leading-snug">
                  {film.title}
                </h3>
                <p className="text-xs text-boneDim mt-1">
                  {film.client} · {film.year}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeFilm && (
          <motion.div
            key="film-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-md flex items-center justify-center p-5 md:p-10"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute top-5 right-5 md:top-8 md:right-8 w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-bone hover:text-gold hover:border-gold transition-colors text-lg"
            >
              ✕
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: SPRING }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="relative w-full aspect-video bg-black rounded-sm overflow-hidden shadow-2xl">
                {embedId ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${embedId}?autoplay=1`}
                    title={activeFilm.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-boneDim text-sm">
                    Video unavailable
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl text-bone">
                  {activeFilm.title}
                </h3>
                <span className="text-xs text-boneDim shrink-0">
                  {activeFilm.client} · {activeFilm.year}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
