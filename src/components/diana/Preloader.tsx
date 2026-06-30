"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SPRING = [0.16, 1, 0.3, 1] as const;

interface PreloaderProps {
  wordmark: string;
  /** rotating words shown while loading */
  words: string[];
  /** media to warm the browser cache with */
  assets: string[];
}

/**
 * Cinematic intro loader. Warms key media (hero + scrub videos, headshot),
 * animates a 0→100 counter, then reveals the page with a curtain wipe.
 */
export default function Preloader({ wordmark, words, assets }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    let mounted = true;

    // Show the intro only once per browser session — subsequent mounts
    // (dev Fast Refresh, internal navigation) skip it instead of replaying.
    try {
      if (sessionStorage.getItem("dr_intro_done")) {
        setProgress(100);
        setDone(true);
        return;
      }
    } catch {
      /* sessionStorage unavailable */
    }

    // Fire-and-forget media warming so the page feels instant after reveal.
    assets.forEach((url) => {
      if (/\.(mp4|webm|mov)$/i.test(url)) {
        const v = document.createElement("video");
        v.preload = "auto";
        v.muted = true;
        v.src = url;
      } else {
        const img = new Image();
        img.src = url;
      }
    });

    // Rotate loading words.
    const wordTimer = setInterval(() => {
      setWordIndex((i) => (i + 1) % Math.max(words.length, 1));
    }, 520);

    // Animate the counter with a timer (reliable even when rAF is throttled
    // in a backgrounded/headless tab), with a guaranteed completion fallback.
    const DURATION = 2300;
    const start = Date.now();
    const counter = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out toward 100
      if (mounted) setProgress(Math.round(eased * 100));
      if (p >= 1) clearInterval(counter);
    }, 40);

    // Hard guarantee the curtain always lifts.
    const finish = setTimeout(() => {
      if (mounted) {
        setProgress(100);
        setDone(true);
        try {
          sessionStorage.setItem("dr_intro_done", "1");
        } catch {
          /* ignore */
        }
      }
    }, DURATION + 350);

    return () => {
      mounted = false;
      clearInterval(counter);
      clearInterval(wordTimer);
      clearTimeout(finish);
    };
  }, [assets, words.length]);

  // Lock scroll while the loader is up.
  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: SPRING }}
          className="fixed inset-0 z-[200] bg-ink overflow-hidden"
        >
          {/* curtain panels that wipe up on exit */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: SPRING }}
          >
            <div className="flex flex-col items-center gap-8 w-full max-w-md">
              <motion.span
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: SPRING }}
                className="font-sans text-[12px] tracking-[0.4em] uppercase text-bone/90"
              >
                {wordmark}
              </motion.span>

              {/* progress bar */}
              <div className="w-full h-px bg-bone/15 relative overflow-hidden">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-gold"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="w-full flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-bone/45">
                <span className="h-4 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={wordIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, ease: SPRING }}
                      className="block"
                    >
                      {words[wordIndex] ?? "Loading"}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="tabular-nums text-bone/70">
                  {String(progress).padStart(3, "0")}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
