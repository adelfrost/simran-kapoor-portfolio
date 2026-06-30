"use client";

import { useRef, useState } from "react";
import type { SiteData, Project } from "@/lib/content";
import Reveal from "./Reveal";

interface DianaWorkProps {
  work: SiteData["work"];
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      const play = v.play();
      if (play) play.catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  const content = (
    <div
      className="group block"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-ink2">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        {project.reel && (
          <video
            ref={videoRef}
            src={project.reel}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <span className="absolute top-5 left-5 text-xs text-gold tabular-nums">
          {project.no}
        </span>
        {project.videoUrl && (
          <span className="absolute top-5 right-5 text-xs text-bone/80 group-hover:text-gold transition-colors">
            ↗
          </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-serif text-2xl text-bone leading-tight">
            {project.title}
          </h3>
          <p className="text-[11px] uppercase tracking-wide text-gold mt-1.5">
            {project.role}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-boneDim tabular-nums mr-1">
          {project.period}
        </span>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="border border-white/15 rounded-full px-3 py-1 text-[10px] uppercase tracking-wider text-boneDim"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <Reveal delay={(index % 2) * 0.1}>
      {project.videoUrl ? (
        <a
          href={project.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </Reveal>
  );
}

export default function DianaWork({ work }: DianaWorkProps) {
  const featured = work.projects.find((p) => p.featured) ?? work.projects[0];
  const rest = work.projects.filter((p) => p.id !== featured.id);

  return (
    <section id="work" className="bg-transparent py-28 md:py-36">
      <div className="max-w-shell mx-auto px-5 md:px-8">
        {/* Section label */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gold tracking-wider tabular-nums">
            {work.no}
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-boneDim">
            — {work.label}
          </span>
          <span className="flex-1 h-px bg-white/10" />
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mt-12">
          <Reveal className="flex-1">
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-bone">
              {work.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-boneDim max-w-sm leading-relaxed lg:text-right">
              {work.intro}
            </p>
          </Reveal>
        </div>

        {/* Featured — magazine spread */}
        <Reveal className="mt-14">
          <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 relative overflow-hidden group">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-ink/70 via-transparent to-transparent" />
              <span className="absolute top-5 left-5 text-xs text-gold tabular-nums">
                {featured.no}
              </span>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs text-gold uppercase tracking-wide">
                {featured.period} — {featured.role}
              </p>
              <h3 className="font-serif text-3xl md:text-5xl text-bone leading-[0.98] mt-3">
                {featured.title}
              </h3>
              <p className="text-sm text-boneDim leading-relaxed mt-5 max-w-xl">
                {featured.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/15 rounded-full px-3 py-1 text-[10px] uppercase tracking-wider text-boneDim"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {featured.videoUrl && (
                <a
                  href={featured.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link-underline inline-block mt-7 text-sm text-bone hover:text-gold transition-colors"
                >
                  Watch film ↗
                </a>
              )}
            </div>
          </article>
        </Reveal>

        {/* Other projects */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-20">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
