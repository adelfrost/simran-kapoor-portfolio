"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { SiteData, ContactPill } from "@/lib/content";
import { useTypewriter } from "./useTypewriter";

interface DianaContactProps {
  contact: SiteData["contact"];
  social: SiteData["site"]["social"];
}

const SPRING = [0.16, 1, 0.3, 1] as const;
const SCRUB_SRC = "/assets/video/contact-scrub.mp4";
const SCRUB_POSTER = "/assets/poster/contact-scrub.jpg";

function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

function CopyPill({ pill }: { pill: ContactPill }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pill.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 bg-transparent border border-paperInk text-paperInk rounded-full px-5 py-2 text-sm hover:bg-paperInk hover:text-paper transition-colors duration-300"
    >
      <CopyIcon />
      {copied ? "Copied ✓" : pill.label}
    </button>
  );
}

/**
 * Cursor-scrubbed video: horizontal cursor position maps directly to the
 * video timeline, so the CRT-monitor character's head turns to track the
 * cursor. The clip is encoded all-intra so every seek is frame-accurate.
 */
function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetRef = useRef(0);
  const lastSetRef = useRef(-1);
  const durationRef = useRef(4);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // On touch / no-hover devices, fall back to a gentle autoplay loop.
    const noHover =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(hover: none)").matches;

    const onMeta = () => {
      durationRef.current = v.duration && isFinite(v.duration) ? v.duration : 4;
      try {
        v.currentTime = 0.001;
      } catch {
        /* not ready */
      }
      if (noHover) {
        v.loop = true;
        v.muted = true;
        v.play().catch(() => {});
      }
    };
    v.addEventListener("loadedmetadata", onMeta);
    if (v.readyState >= 1) onMeta();

    const onMove = (e: MouseEvent) => {
      const x = e.clientX / Math.max(window.innerWidth, 1);
      targetRef.current = Math.min(Math.max(x, 0), 1) * durationRef.current;
    };

    if (!noHover) {
      window.addEventListener("mousemove", onMove, { passive: true });

      const loop = () => {
        const vid = videoRef.current;
        if (vid && durationRef.current) {
          const cur = vid.currentTime;
          const tgt = targetRef.current;
          const next = cur + (tgt - cur) * 0.2; // ease toward cursor
          if (Math.abs(next - cur) > 0.003 && Math.abs(next - lastSetRef.current) > 0.003) {
            try {
              vid.currentTime = next;
              lastSetRef.current = next;
            } catch {
              /* seek not ready */
            }
          }
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      playsInline
      preload="auto"
      poster={SCRUB_POSTER}
      aria-hidden
      className="absolute inset-0 w-full h-full object-cover object-[62%_center]"
    >
      <source src={SCRUB_SRC} type="video/mp4" />
    </video>
  );
}

export default function DianaContact({ contact, social }: DianaContactProps) {
  const { displayed, done } = useTypewriter(contact.typewriter);
  const [showPills, setShowPills] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setShowPills(true), 400);
    return () => clearTimeout(id);
  }, []);

  void social;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-paper text-paperInk min-h-screen flex items-center py-28"
    >
      {/* Cursor-scrubbed character video */}
      <ScrubVideo />

      {/* Left-weighted paper wash so copy stays crisp while the character reads on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/85 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-paper/60 via-transparent to-paper/30" />

      <div className="relative z-10 max-w-shell mx-auto px-5 md:px-8 w-full">
        <div className="max-w-2xl">
          {/* Section label */}
          <div className="flex items-center gap-3 text-paperInk/50">
            <span className="text-xs tabular-nums">{contact.no}</span>
            <span className="text-xs uppercase tracking-[0.25em]">— {contact.label}</span>
          </div>

          {/* Typewriter line */}
          <p className="mt-10 font-sans text-[clamp(22px,4.6vw,40px)] leading-tight text-paperInk min-h-[1.4em] mb-8">
            {displayed}
            {!done && (
              <span className="inline-block w-[2px] h-[1.1em] bg-paperInk align-middle ml-[2px] blink-cursor" />
            )}
          </p>

          {/* Pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={showPills ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease: SPRING }}
            className="flex flex-wrap gap-3"
          >
            {contact.pills.map((pill) =>
              pill.type === "copy" ? (
                <CopyPill key={pill.id} pill={pill} />
              ) : (
                <a
                  key={pill.id}
                  href={pill.href}
                  {...(pill.type === "mail"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex items-center bg-paperInk text-paper border border-black/10 rounded-full px-5 py-2 text-sm hover:bg-gold hover:text-ink transition-colors duration-300"
                >
                  {pill.label} — {pill.value}
                </a>
              ),
            )}
          </motion.div>

          {/* Footer row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={showPills ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, ease: SPRING, delay: 0.15 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-10 text-sm text-paperInk/70"
          >
            <span>{contact.location}</span>
            <span className="flex items-center gap-2">
              <span className="block w-2 h-2 rounded-full bg-[#3f8f57] pulse-dot" />
              {contact.availability}
            </span>
            <span className="text-goldDim font-medium">{contact.focus.join(" · ")}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
