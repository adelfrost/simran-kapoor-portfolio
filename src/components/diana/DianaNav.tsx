"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SiteData } from "@/lib/content";

interface DianaNavProps {
  nav: SiteData["nav"];
}

const SPRING = [0.16, 1, 0.3, 1] as const;

function useClock(timezone: string): string {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: timezone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timezone]);
  return time;
}

export default function DianaNav({ nav }: DianaNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useClock(nav.clock.timezone);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: SPRING }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-shell mx-auto px-5 md:px-8 py-5 flex items-center justify-between">
        {/* LEFT — wordmark */}
        <a
          href="#"
          className="font-sans font-semibold text-[13px] tracking-[0.18em] text-bone relative z-50"
        >
          {nav.wordmark}
        </a>

        {/* CENTER — links */}
        <nav className="hidden md:flex items-center gap-7">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline text-xs uppercase tracking-[0.12em] text-boneDim hover:text-bone transition-colors duration-300"
            >
              <span className="text-[9px] text-gold/70 mr-1.5">{link.index}</span>
              <span className="text-gold/40">/</span>{" "}
              {link.label}
            </a>
          ))}
        </nav>

        {/* RIGHT — clock + CTA */}
        <div className="hidden md:flex items-center gap-5">
          <span className="text-[11px] tabular-nums text-boneDim tracking-wide">
            {nav.clock.label} {time}
          </span>
          <a
            href={nav.cta.href}
            className="bg-gold text-ink rounded-full px-5 py-2 text-[13px] font-medium hover:bg-[#d8b271] transition-colors duration-300"
          >
            {nav.cta.label} ↗
          </a>
        </div>

        {/* MOBILE — hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative z-50 flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
        >
          <span
            className={`block w-6 h-px bg-bone transition-transform duration-300 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-bone transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-6 h-px bg-bone transition-transform duration-300 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* MOBILE — overlay panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: SPRING }}
            className="md:hidden fixed inset-0 z-40 bg-ink/97 backdrop-blur-xl flex flex-col justify-center px-6 gap-6"
          >
            {nav.links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: SPRING, delay: 0.08 + i * 0.06 }}
                className="text-3xl font-serif text-bone flex items-baseline gap-3"
              >
                <span className="text-xs text-gold/70 font-sans tracking-widest">
                  {link.index}
                </span>
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: SPRING, delay: 0.4 }}
              className="mt-6 flex flex-col gap-5"
            >
              <a
                href={nav.cta.href}
                onClick={() => setOpen(false)}
                className="bg-gold text-ink rounded-full px-6 py-3 text-sm font-medium w-max"
              >
                {nav.cta.label} ↗
              </a>
              <span className="text-[11px] tabular-nums text-boneDim tracking-wide">
                {nav.clock.label} {time}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
