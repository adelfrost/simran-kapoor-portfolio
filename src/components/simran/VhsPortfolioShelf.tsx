"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { HospitalityBrand, VhsFilmItem } from "@/lib/content";

interface Props {
  brands: HospitalityBrand[];
  items: VhsFilmItem[];
}

const INK_BLOBS = [
  { cx: 150, cy: 330, delay: 0 },
  { cx: 340, cy: 600, delay: 120 },
  { cx: 250, cy: 120, delay: 220 },
  { cx: 90, cy: 760, delay: 300 },
  { cx: 400, cy: 250, delay: 360 },
  { cx: 260, cy: 860, delay: 420 },
  { cx: 230, cy: 470, delay: 180 },
];

function smoothstep(x: number) {
  return x * x * (3 - 2 * x);
}

function BrandLogo({ brand }: { brand: HospitalityBrand }) {
  switch (brand.id) {
    case "mondrian":
      return (
        <svg viewBox="0 0 180 40" className="h-7 w-auto" fill="none" aria-label="Mondrian Doha">
          <rect x="2" y="6" width="12" height="28" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="6" width="14" height="14" fill="#1B4D3E" />
          <rect x="14" y="20" width="14" height="14" stroke="currentColor" strokeWidth="2" />
          <text x="38" y="25" fill="currentColor" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="15" letterSpacing="0.16em">
            MONDRIAN
          </text>
          <text x="39" y="36" fill="currentColor" opacity="0.65" fontFamily="Inter Tight, sans-serif" fontWeight="600" fontSize="8" letterSpacing="0.34em">
            DOHA
          </text>
        </svg>
      );
    case "waldorf":
      return (
        <svg viewBox="0 0 190 40" className="h-7 w-auto" fill="none" aria-label="Waldorf Astoria Doha">
          <path d="M8 10L14 30L20 14L26 30L32 10" stroke="currentColor" strokeWidth="1.8" />
          <text x="42" y="23" fill="currentColor" fontFamily="Newsreader, serif" fontSize="14" letterSpacing="0.14em">
            WALDORF ASTORIA
          </text>
          <text x="42" y="34" fill="currentColor" opacity="0.6" fontFamily="Inter Tight, sans-serif" fontSize="7.5" letterSpacing="0.26em">
            DOHA WEST BAY
          </text>
        </svg>
      );
    case "chedi":
      return (
        <svg viewBox="0 0 175 40" className="h-7 w-auto" fill="none" aria-label="The Chedi Katara">
          <circle cx="17" cy="20" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M17 11V29M10 20H24" stroke="currentColor" strokeWidth="1.2" />
          <text x="37" y="23" fill="currentColor" fontFamily="Newsreader, serif" fontSize="15" letterSpacing="0.18em">
            THE CHEDI
          </text>
          <text x="38" y="34" fill="currentColor" opacity="0.6" fontFamily="Inter Tight, sans-serif" fontSize="7.5" letterSpacing="0.24em">
            KATARA · DOHA
          </text>
        </svg>
      );
    case "kempinski":
      return (
        <svg viewBox="0 0 185 40" className="h-7 w-auto" fill="none" aria-label="Marsa Malaz Kempinski">
          <polygon points="17,7 26,20 17,33 8,20" stroke="currentColor" strokeWidth="1.5" />
          <text x="36" y="22" fill="currentColor" fontFamily="Newsreader, serif" fontSize="14.5" letterSpacing="0.15em">
            KEMPINSKI
          </text>
          <text x="37" y="34" fill="currentColor" opacity="0.6" fontFamily="Inter Tight, sans-serif" fontSize="7.5" letterSpacing="0.2em">
            MARSA MALAZ · DOHA
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 205 40" className="h-7 w-auto" fill="none" aria-label="IHG InterContinental Doha Beach and Spa">
          <rect x="4" y="9" width="24" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <text x="8" y="24" fill="currentColor" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="9.5" letterSpacing="0.06em">
            IHG
          </text>
          <text x="36" y="21" fill="currentColor" fontFamily="Newsreader, serif" fontSize="13.5" letterSpacing="0.08em">
            INTERCONTINENTAL
          </text>
          <text x="37" y="33" fill="currentColor" opacity="0.6" fontFamily="Inter Tight, sans-serif" fontSize="7" letterSpacing="0.22em">
            DOHA BEACH & SPA
          </text>
        </svg>
      );
  }
}

export default function VhsPortfolioShelf({ brands, items }: Props) {
  const safeItems = useMemo(() => (items.length > 0 ? items : []), [items]);
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [captionDir, setCaptionDir] = useState<number>(1);
  const [detailOpen, setDetailOpen] = useState<boolean>(false);
  const [showVideo, setShowVideo] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement>(null);
  const shelfWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const tapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const playRingRef = useRef<HTMLButtonElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const blobRefs = useRef<(SVGCircleElement | null)[]>([]);
  const tabsWrapRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);

  const count = safeItems.length;
  const virtualCount = count * 3;

  // Motion engine state
  const stateRef = useRef({
    s: count > 0 ? count : 0,
    T: count > 0 ? count : 0,
    hover: -1,
    lifts: new Float32Array(Math.max(36, virtualCount)),
    mx: 0,
    my: 0,
    cx: 0,
    cy: 0,
    tiltX: 0,
    tiltY: 0,
    onCover: false,
    isOpen: false,
    dragging: false,
    dragStartX: 0,
    dragStartT: 0,
    didDrag: false,
    wheelTimer: 0 as unknown as number,
    H: 360,
    ws: 60,
    d: 190,
    gap: 11,
  });

  useEffect(() => {
    stateRef.current.isOpen = detailOpen;
    const lenis = (window as unknown as { __simranLenis?: { stop?: () => void; start?: () => void } }).__simranLenis;
    if (detailOpen) {
      lenis?.stop?.();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start?.();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start?.();
      document.body.style.overflow = "";
    };
  }, [detailOpen]);

  // Measure --H from probe
  const measure = useCallback(() => {
    const probe = probeRef.current;
    const stage = stageRef.current;
    if (!probe || !stage) return;
    const H = probe.getBoundingClientRect().height || 340;
    const ws = (H * 142) / 840;
    const d = (H * 474) / 900;
    const gap = H * 0.03;
    stateRef.current.H = H;
    stateRef.current.ws = ws;
    stateRef.current.d = d;
    stateRef.current.gap = gap;
    stage.style.setProperty("--ws", `${ws}px`);
    stage.style.setProperty("--d", `${d}px`);
  }, []);

  // Update sliding cobalt indicator on brand/era tabs
  const updateTabIndicator = useCallback((brandId: string) => {
    const tabs = ["all", ...brands.map((b) => b.id)];
    const idx = tabs.indexOf(brandId);
    const btn = tabRefs.current[idx >= 0 ? idx : 0];
    const ind = indicatorRef.current;
    if (!btn || !ind) return;
    ind.style.width = `${btn.offsetWidth}px`;
    ind.style.transform = `translateX(${btn.offsetLeft}px)`;
  }, [brands]);

  useEffect(() => {
    updateTabIndicator(selectedBrand);
    window.addEventListener("resize", () => updateTabIndicator(selectedBrand));
    return () => window.removeEventListener("resize", () => updateTabIndicator(selectedBrand));
  }, [selectedBrand, updateTabIndicator]);

  // Jump shelf to first item of selected brand
  const selectBrand = useCallback(
    (brandId: string) => {
      setSelectedBrand(brandId);
      if (count === 0) return;
      const targetFilmIdx =
        brandId === "all"
          ? 0
          : Math.max(
              0,
              safeItems.findIndex((it) => it.brandId === brandId)
            );
      const st = stateRef.current;
      const curMod = ((Math.round(st.T) % count) + count) % count;
      let diff = targetFilmIdx - curMod;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      st.T = Math.round(st.T) + diff;
    },
    [count, safeItems]
  );

  // Open detail sheet with WAAPI paper grow + SVG ink blot reveal
  const openDetail = useCallback(() => {
    if (count === 0) return;
    const st = stateRef.current;
    st.T = Math.round(st.T);
    const activeV = ((Math.round(st.s) % virtualCount) + virtualCount) % virtualCount;
    const coverEl = tapeRefs.current[activeV]?.querySelector(".vhs-cover") as HTMLElement | null;
    const rect = coverEl?.getBoundingClientRect();

    setShowVideo(false);
    setDetailOpen(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const detailEl = detailRef.current;
    if (!detailEl) return;

    blobRefs.current.forEach((b) => b?.setAttribute("r", reduced ? "720" : "0"));

    if (rect && !reduced) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const top = Math.max(0, rect.top);
      const left = Math.max(0, rect.left);
      const right = Math.max(0, vw - rect.right);
      const bottom = Math.max(0, vh - rect.bottom);

      detailEl.style.transformOrigin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
      detailEl.getAnimations().forEach((a) => a.cancel());
      detailEl.animate(
        [
          {
            clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 3px)`,
            transform: "rotate(-4.5deg)",
          },
          {
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            transform: "rotate(0deg)",
          },
        ],
        { duration: 1050, easing: "cubic-bezier(0.76, 0, 0.18, 1)", fill: "both" }
      );
    }

    // Ink blot rAF loop
    if (!reduced) {
      const start = performance.now() + 520;
      const tickInk = (now: number) => {
        if (now < start) {
          requestAnimationFrame(tickInk);
          return;
        }
        const elapsed = now - start;
        INK_BLOBS.forEach((blob, i) => {
          const p = Math.min(1, Math.max(0, (elapsed - blob.delay) / 1250));
          const eased = 1 - Math.pow(1 - p, 3);
          blobRefs.current[i]?.setAttribute("r", String(eased * 720));
        });
        if (elapsed < 2400) requestAnimationFrame(tickInk);
      };
      requestAnimationFrame(tickInk);
    }
  }, [count, virtualCount]);

  const closeDetail = useCallback(() => {
    const detailEl = detailRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!detailEl || reduced) {
      setDetailOpen(false);
      setShowVideo(false);
      return;
    }

    const st = stateRef.current;
    const activeV = ((Math.round(st.s) % virtualCount) + virtualCount) % virtualCount;
    const coverEl = tapeRefs.current[activeV]?.querySelector(".vhs-cover") as HTMLElement | null;
    const rect = coverEl?.getBoundingClientRect();

    if (rect) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const anim = detailEl.animate(
        [
          { clipPath: "inset(0px 0px 0px 0px round 0px)", transform: "rotate(0deg)" },
          {
            clipPath: `inset(${Math.max(0, rect.top)}px ${Math.max(0, vw - rect.right)}px ${Math.max(0, vh - rect.bottom)}px ${Math.max(0, rect.left)}px round 3px)`,
            transform: "rotate(-4.5deg)",
          },
        ],
        { duration: 850, easing: "cubic-bezier(0.76, 0, 0.18, 1)", fill: "both" }
      );
      anim.onfinish = () => {
        detailEl.getAnimations().forEach((a) => a.cancel());
        setDetailOpen(false);
        setShowVideo(false);
      };
    } else {
      setDetailOpen(false);
      setShowVideo(false);
    }
  }, [virtualCount]);

  // Main rAF motion loop
  useEffect(() => {
    if (count === 0) return;
    measure();
    window.addEventListener("resize", measure);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = performance.now();
    let prevActive = activeIdx;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const st = stateRef.current;
      const k = reduced ? 1 : st.dragging ? 18 : 5.2;
      const alpha = reduced ? 1 : 1 - Math.exp(-k * dt);

      if (Math.abs(st.T - st.s) < 1e-4) {
        st.s = st.T;
      } else {
        st.s += (st.T - st.s) * alpha;
      }

      // Normalise loops
      if (st.s > count * 4 || st.s < -count * 4) {
        const shift = Math.floor(st.s / count) * count - count;
        st.s -= shift;
        st.T -= shift;
      }

      const curActive = ((Math.round(st.s) % count) + count) % count;
      if (curActive !== prevActive) {
        setCaptionDir(st.T - st.s >= 0 ? 1 : -1);
        setActiveIdx(curActive);
        prevActive = curActive;
      }

      // Tilt calculation
      const wrapRect = shelfWrapRef.current?.getBoundingClientRect();
      const vw = window.innerWidth;
      const cy = wrapRect ? wrapRect.top + wrapRect.height / 2 : window.innerHeight / 2;
      const onCover =
        !st.isOpen &&
        Math.abs(st.T - st.s) < 0.3 &&
        Math.abs(st.mx - vw / 2) < 0.55 * st.d &&
        Math.abs(st.my - cy) < 0.55 * st.H;
      st.onCover = onCover;

      const targetTiltY = onCover
        ? ((st.mx - vw / 2) / (0.55 * st.d)) * 9
        : ((st.mx - vw / 2) / Math.max(1, vw)) * 5;
      const targetTiltX = onCover ? -((st.my - cy) / (st.H / 2)) * 6 : 0;
      const tiltAlpha = reduced ? 1 : 1 - Math.exp(-7 * dt);
      st.tiltX += (targetTiltX - st.tiltX) * tiltAlpha;
      st.tiltY += (targetTiltY - st.tiltY) * tiltAlpha;

      // Position 36 tapes
      const half = virtualCount / 2;
      for (let v = 0; v < virtualCount; v++) {
        const el = tapeRefs.current[v];
        if (!el) continue;

        let r = ((v - st.s) % virtualCount + virtualCount) % virtualCount;
        if (r > half) r -= virtualCount;

        const B = Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5;
        const x = r * (st.ws + st.gap) + (st.d - st.ws + 1.6 * st.gap) * B;

        if (Math.abs(x) > vw / 2 + 1.5 * st.d) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const liftTarget = st.hover === v && Math.abs(r) > 0.5 ? 1 : 0;
        const liftAlpha = reduced ? 1 : 1 - Math.exp(-12 * dt);
        st.lifts[v] += (liftTarget - st.lifts[v]) * liftAlpha;

        const rotY = -90 * o + st.tiltY * o;
        const rotX = st.tiltX * o;
        const rotZ = -4.5 * o;
        const tz = o * 0.2 * st.H;
        const ty = -o * 0.025 * st.H - st.lifts[v] * 0.045 * st.H;

        el.style.transform = `translate3d(${x}px, ${ty}px, ${tz}px) rotateZ(${rotZ}deg) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));

        const spineEl = el.querySelector(".vhs-spine") as HTMLElement | null;
        const coverEl = el.querySelector(".vhs-cover") as HTMLElement | null;
        if (spineEl) {
          spineEl.style.setProperty("--shade", (o * 0.55).toFixed(3));
          spineEl.style.pointerEvents = o > 0.5 ? "none" : "auto";
        }
        if (coverEl) {
          coverEl.style.setProperty("--shade", ((1 - o) * 0.5).toFixed(3));
          coverEl.style.pointerEvents = o > 0.5 ? "auto" : "none";
        }
      }

      // Play ring
      if (playRingRef.current) {
        const ringScale = st.isOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(st.T - st.s) * 3));
        playRingRef.current.style.left = `calc(50% - ${0.5 * st.d + 6}px)`;
        playRingRef.current.style.top = `calc(50% + ${0.36 * st.H}px)`;
        playRingRef.current.style.transform = `translate(-50%, -50%) scale(${ringScale})`;
      }

      // Smooth cursor
      if (cursorRef.current) {
        const cAlpha = 1 - Math.exp(-16 * dt);
        st.cx += (st.mx - st.cx) * cAlpha;
        st.cy += (st.my - st.cy) * cAlpha;
        cursorRef.current.style.transform = `translate3d(${st.cx}px, ${st.cy}px, 0)`;

        const hoveredEl = document.elementFromPoint(st.mx, st.my);
        const insideShelf = Boolean(sectionRef.current?.contains(hoveredEl));
        cursorRef.current.setAttribute("data-visible", insideShelf && !st.isOpen ? "true" : "false");
        const mode = st.onCover
          ? "open"
          : st.hover !== -1
            ? "spine"
            : hoveredEl?.closest("button, a")
              ? "btn"
              : "default";
        cursorRef.current.setAttribute("data-mode", mode);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
    };
  }, [activeIdx, count, measure, virtualCount]);

  // Keyboard & pointer listeners
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const st = stateRef.current;
      st.mx = e.clientX;
      st.my = e.clientY;
      if (st.dragging) {
        const dx = e.clientX - st.dragStartX;
        if (Math.abs(dx) > 10) st.didDrag = true;
        st.T = st.dragStartT - dx / Math.max(1, st.ws + st.gap);
      }
    };
    const onPointerUp = () => {
      const st = stateRef.current;
      if (st.dragging) {
        st.dragging = false;
        st.T = Math.round(st.T);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && detailOpen) {
        closeDetail();
        return;
      }
      if (detailOpen) return;
      if (e.key === "ArrowLeft") stateRef.current.T = Math.round(stateRef.current.T) - 1;
      if (e.key === "ArrowRight") stateRef.current.T = Math.round(stateRef.current.T) + 1;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeDetail, detailOpen]);

  const activeFilm = safeItems[activeIdx] || safeItems[0];

  return (
    <div id="portfolio">
      {/* Hospitality Brand Selector (Mondrian Doha FIRST + Waldorf + Chedi + Kempinski + IHG Future) */}
      <div className="k-brands-bridge">
        <div className="k-brands-header">
          <div>
            <p className="vhs-lbl text-[#1B4D3E] mb-2">HOSPITALITY PORTFOLIO · DOHA, QATAR</p>
            <h2 className="k-section-h2" style={{ fontSize: "clamp(2.4rem, 4.5vw, 4.5rem)" }}>
              Properties &amp; <span className="k-alt-word">campaigns</span>
            </h2>
          </div>
          <p className="k-paragraph max-w-md opacity-75">
            Select a luxury property below to jump the campaign shelf, or browse every reel across Simran Kapoor&apos;s career.
          </p>
        </div>

        <div className="k-brands-grid">
          {brands.map((brand) => {
            const isSelected = selectedBrand === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => selectBrand(brand.id)}
                data-active={isSelected ? "true" : "false"}
                data-future={brand.isFuture ? "true" : "false"}
                className="k-brand-card"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="k-brand-badge">{brand.badgeText}</span>
                  <span className="vhs-lbl opacity-60">{brand.period}</span>
                </div>
                <div className="my-2">
                  <BrandLogo brand={brand} />
                </div>
                <div className="mt-3">
                  <p className="text-xs font-semibold tracking-wide uppercase opacity-90">{brand.role}</p>
                  <p className="text-[11px] leading-snug opacity-70 mt-1 line-clamp-2">{brand.highlight}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Leon Vasari 3D VHS Filmography Shelf */}
      <section ref={sectionRef} className="vhs-section" aria-label="Campaign filmography shelf">
        {/* Paper grain overlay */}
        <svg className="vhs-grain" width="100%" height="100%" aria-hidden="true">
          <filter id="vhsPaperNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0.22 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#vhsPaperNoise)" />
        </svg>

        {/* Off-screen height probe for --H */}
        <div
          ref={probeRef}
          aria-hidden="true"
          style={{ position: "absolute", height: "var(--H)", width: 1, visibility: "hidden", pointerEvents: "none" }}
        />

        {/* Top Bar + Filter Tabs */}
        <div className="flex flex-col items-center gap-4 z-10">
          <div ref={tabsWrapRef} className="vhs-tabs" role="tablist" aria-label="Properties">
            <div ref={indicatorRef} className="vhs-tabs-indicator" />
            <button
              ref={(el) => {
                tabRefs.current[0] = el;
              }}
              type="button"
              className="vhs-box vhs-lbl vhs-tab-btn"
              data-active={selectedBrand === "all" ? "true" : "false"}
              onClick={() => selectBrand("all")}
            >
              ALL
            </button>
            {brands.map((b, i) => (
              <button
                key={b.id}
                ref={(el) => {
                  tabRefs.current[i + 1] = el;
                }}
                type="button"
                className="vhs-box vhs-lbl vhs-tab-btn"
                data-active={selectedBrand === b.id ? "true" : "false"}
                onClick={() => selectBrand(b.id)}
              >
                {b.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Shelf Stage */}
        <div
          ref={shelfWrapRef}
          className="vhs-shelf-wrap"
          onPointerDown={(e) => {
            const st = stateRef.current;
            st.dragging = true;
            st.didDrag = false;
            st.dragStartX = e.clientX;
            st.dragStartT = st.T;
          }}
          onWheel={(e) => {
            if (detailOpen) return;
            const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (Math.abs(delta) < 2) return;
            const st = stateRef.current;
            st.T += (delta / Math.max(1, st.ws + st.gap)) * 0.5;
            window.clearTimeout(st.wheelTimer);
            st.wheelTimer = window.setTimeout(() => {
              st.T = Math.round(st.T);
            }, 160);
          }}
        >
          <div ref={stageRef} className="vhs-stage">
            {Array.from({ length: virtualCount }).map((_, v) => {
              const film = safeItems[v % count];
              if (!film) return null;
              const mediaTypeLabel = film.videoUrl
                ? "VIDEO"
                : film.duration.toLowerCase().includes("still") || film.duration.toLowerCase().includes("photo")
                  ? "IMAGE"
                  : "CAMPAIGN";
              return (
                <div
                  key={`${film.id}-${v}`}
                  ref={(el) => {
                    tapeRefs.current[v] = el;
                  }}
                  className="vhs-tape"
                  onPointerEnter={() => {
                    stateRef.current.hover = v;
                  }}
                  onPointerLeave={() => {
                    if (stateRef.current.hover === v) stateRef.current.hover = -1;
                  }}
                  onClick={() => {
                    const st = stateRef.current;
                    if (st.didDrag) return;
                    let r = ((v - st.s) % virtualCount + virtualCount) % virtualCount;
                    if (r > virtualCount / 2) r -= virtualCount;
                    if (Math.abs(r) < 0.5) {
                      openDetail();
                    } else {
                      st.T = Math.round(st.T + r);
                    }
                  }}
                >
                  {/* Spine Face */}
                  <div
                    className="vhs-face vhs-spine"
                    style={{ backgroundColor: film.spineColor, color: film.spineTextColor }}
                  >
                    <span className="vhs-lbl text-[8px] opacity-80">{film.year}</span>
                    <span
                      className="font-serif text-[11px] tracking-widest uppercase"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {film.title}
                    </span>
                    <span className="vhs-lbl text-[7px] border border-current px-1 py-0.5">{mediaTypeLabel}</span>
                  </div>

                  {/* Cover Face */}
                  <div className="vhs-face vhs-cover">
                    <img
                      src={film.coverImage}
                      alt={film.title}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(20,17,16,0.55) 0%, rgba(20,17,16,0) 35%, rgba(20,17,16,0.75) 100%)",
                      }}
                    >
                      <span className="vhs-lbl text-[8px] text-[#faf3e4]/90">
                        SIMRAN KAPOOR · {film.era}
                      </span>
                      <div>
                        <p className="font-serif text-[#faf3e4] text-sm leading-tight">{film.title}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="vhs-lbl text-[7px] text-[#ffd46e]">{film.tag}</span>
                          <span className="vhs-lbl text-[7px] border border-[#faf3e4]/60 text-[#faf3e4] px-1 py-0.5">
                            {mediaTypeLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cobalt Play Ring */}
          <button
            ref={playRingRef}
            type="button"
            className="vhs-play-ring"
            aria-label="Open campaign"
            onClick={openDetail}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ marginLeft: 2 }}>
              <polygon points="2,1 11,6 2,11" />
            </svg>
          </button>

          {/* Left & Right Arrows */}
          <button
            type="button"
            className="vhs-arrow vhs-arrow-left"
            aria-label="Previous campaign"
            onClick={() => {
              stateRef.current.T = Math.round(stateRef.current.T) - 1;
            }}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
              <path d="M5 1L1 5L5 9M1 5H17" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <button
            type="button"
            className="vhs-arrow vhs-arrow-right"
            aria-label="Next campaign"
            onClick={() => {
              stateRef.current.T = Math.round(stateRef.current.T) + 1;
            }}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
              <path d="M13 1L17 5L13 9M17 5H1" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>

        {/* Masked Caption Swap */}
        {activeFilm && (
          <div className="vhs-caption" aria-live="polite" key={`${activeFilm.id}-${captionDir}`}>
            <div className="vhs-mask">
              <div className="vhs-caption-title">{activeFilm.title}</div>
            </div>
            <div className="vhs-mask">
              <div className="vhs-lbl vhs-caption-sub">
                {activeFilm.subtitle} / {activeFilm.era}
              </div>
            </div>
            <div className="vhs-mask">
              <div className="vhs-caption-year">{activeFilm.year}</div>
            </div>
          </div>
        )}

        {/* Custom Cobalt OPEN Cursor */}
        <div ref={cursorRef} className="vhs-cursor" data-visible="false" data-mode="default" aria-hidden="true">
          <div className="vhs-cursor-ring" />
          <div className="vhs-cursor-dot" />
          <div className="vhs-cursor-label">
            OPEN
          </div>
        </div>
      </section>

      {/* Expanding Paper Sheet + Ink Blot Detail Modal */}
      {activeFilm && (
        <div
          ref={detailRef}
          className="vhs-detail"
          data-lenis-prevent=""
          data-open={detailOpen ? "true" : "false"}
          role="dialog"
          aria-modal="true"
          aria-label={activeFilm.title}
        >
          <button
            type="button"
            className="vhs-box vhs-lbl vhs-detail-close"
            onClick={closeDetail}
          >
            CLOSE
          </button>

          <div className="vhs-detail-left">
            <p className="vhs-lbl text-[#1B4D3E]">
              {activeFilm.subtitle} / {activeFilm.tag}
            </p>
            <h2 className="vhs-detail-title">{activeFilm.title}</h2>
            <p className="vhs-lbl text-[#4A6B5D]">
              {activeFilm.year} / {activeFilm.genre} / {activeFilm.duration}
            </p>
            <p className="vhs-detail-synopsis">{activeFilm.synopsis}</p>
            <p className="vhs-detail-credit">{activeFilm.credit}</p>

            {activeFilm.videoUrl && (
              <button
                type="button"
                className="vhs-lbl vhs-detail-watch"
                onClick={() => setShowVideo((v) => !v)}
              >
                {showVideo ? "HIDE FILM" : "WATCH CAMPAIGN"}
              </button>
            )}
          </div>

          <div className="vhs-detail-right">
            {showVideo && activeFilm.videoUrl ? (
              <div className="w-full h-full max-h-[76vh] aspect-video bg-black shadow-2xl rounded overflow-hidden">
                <iframe
                  src={activeFilm.videoUrl}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  title={activeFilm.title}
                />
              </div>
            ) : (
              <svg
                viewBox="0 0 474 900"
                className="h-[min(100%,78vh)] w-auto max-w-full"
                aria-hidden="true"
              >
                <defs>
                  <filter id="vhsInkFilter" x="-40%" y="-40%" width="180%" height="180%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="7" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="120" xChannelSelector="R" yChannelSelector="G" />
                  </filter>
                  <mask id="vhsInkMask" maskUnits="userSpaceOnUse" x="-200" y="-200" width="874" height="1300">
                    <g filter="url(#vhsInkFilter)" fill="#ffffff">
                      {INK_BLOBS.map((b, i) => (
                        <circle
                          key={i}
                          ref={(el) => {
                            blobRefs.current[i] = el;
                          }}
                          cx={b.cx}
                          cy={b.cy}
                          r="0"
                        />
                      ))}
                    </g>
                  </mask>
                  <clipPath id="vhsPosterClip">
                    <rect x="0" y="0" width="474" height="900" rx="4" />
                  </clipPath>
                </defs>
                <g clipPath="url(#vhsPosterClip)" mask="url(#vhsInkMask)">
                  <image
                    href={activeFilm.coverImage}
                    x="0"
                    y="0"
                    width="474"
                    height="900"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </g>
              </svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
