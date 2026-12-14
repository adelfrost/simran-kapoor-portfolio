"use client";

import React, { useEffect, useRef } from "react";
import type { SiteData } from "@/lib/content";
import VhsPortfolioShelf from "./VhsPortfolioShelf";
import "@/app/kolibrie.css";

interface Props {
  data: SiteData;
}

const DRAW_VARIANTS = [
  "M5 20.9999C26.7762 16.2245 49.5532 11.5572 71.7979 14.6666C84.9553 16.5057 97.0392 21.8432 109.987 24.3888C116.413 25.6523 123.012 25.5143 129.042 22.6388C135.981 19.3303 142.586 15.1422 150.092 13.3333C156.799 11.7168 161.702 14.6225 167.887 16.8333C181.562 21.7212 194.975 22.6234 209.252 21.3888C224.678 20.0548 239.912 17.991 255.42 18.3055C272.027 18.6422 288.409 18.867 305 17.9999",
  "M5 24.2592C26.233 20.2879 47.7083 16.9968 69.135 13.8421C98.0469 9.5853 128.407 4.02322 158.059 5.14674C172.583 5.69708 187.686 8.66104 201.598 11.9696C207.232 13.3093 215.437 14.9471 220.137 18.3619C224.401 21.4596 220.737 25.6575 217.184 27.6168C208.309 32.5097 197.199 34.281 186.698 34.8486C183.159 35.0399 147.197 36.2657 155.105 26.5837C158.11 22.9053 162.993 20.6229 167.764 18.7924C178.386 14.7164 190.115 12.1115 201.624 10.3984C218.367 7.90626 235.528 7.06127 252.521 7.49276C258.455 7.64343 264.389 7.92791 270.295 8.41825C280.321 9.25056 296 10.8932 305 13.0242",
  "M5 29.5014C9.61174 24.4515 12.9521 17.9873 20.9532 17.5292C23.7742 17.3676 27.0987 17.7897 29.6575 19.0014C33.2644 20.7093 35.6481 24.0004 39.4178 25.5014C48.3911 29.0744 55.7503 25.7731 63.3048 21.0292C67.9902 18.0869 73.7668 16.1366 79.3721 17.8903C85.1682 19.7036 88.2173 26.2464 94.4121 27.2514C102.584 28.5771 107.023 25.5064 113.276 20.6125C119.927 15.4067 128.83 12.3333 137.249 15.0014C141.418 16.3225 143.116 18.7528 146.581 21.0014C149.621 22.9736 152.78 23.6197 156.284 24.2514C165.142 25.8479 172.315 17.5185 179.144 13.5014C184.459 10.3746 191.785 8.74853 195.868 14.5292C199.252 19.3205 205.597 22.9057 211.621 22.5014C215.553 22.2374 220.183 17.8356 222.979 15.5569C225.4 13.5845 227.457 11.1105 230.742 10.5292C232.718 10.1794 234.784 12.9691 236.164 14.0014C238.543 15.7801 240.717 18.4775 243.356 19.8903C249.488 23.1729 255.706 21.2551 261.079 18.0014C266.571 14.6754 270.439 11.5202 277.146 13.6125C280.725 14.7289 283.221 17.209 286.393 19.0014C292.321 22.3517 298.255 22.5014 305 22.5014",
  "M17.0039 32.6826C32.2307 32.8412 47.4552 32.8277 62.676 32.8118C67.3044 32.807 96.546 33.0555 104.728 32.0775C113.615 31.0152 104.516 28.3028 102.022 27.2826C89.9573 22.3465 77.3751 19.0254 65.0451 15.0552C57.8987 12.7542 37.2813 8.49399 44.2314 6.10216C50.9667 3.78422 64.2873 5.81914 70.4249 5.96641C105.866 6.81677 141.306 7.58809 176.75 8.59886C217.874 9.77162 258.906 11.0553 300 14.4892",
  "M4.99805 20.9998C65.6267 17.4649 126.268 13.845 187.208 12.8887C226.483 12.2723 265.751 13.2796 304.998 13.9998",
  "M5 29.8857C52.3147 26.9322 99.4329 21.6611 146.503 17.1765C151.753 16.6763 157.115 15.9505 162.415 15.6551C163.28 15.6069 165.074 15.4123 164.383 16.4275C161.704 20.3627 157.134 23.7551 153.95 27.4983C153.209 28.3702 148.194 33.4751 150.669 34.6605C153.638 36.0819 163.621 32.6063 165.039 32.2029C178.55 28.3608 191.49 23.5968 204.869 19.5404C231.903 11.3436 259.347 5.83254 288.793 5.12258C294.094 4.99476 299.722 4.82265 305 5.45025",
];

const FRAME_COLORS: Record<string, string> = {
  tomato: "var(--tomato)",
  sky: "var(--sky)",
  butter: "var(--butter)",
  sage: "var(--sage)",
  pink: "var(--pink)",
};

function MarqueeIcon({ idx }: { idx: number }) {
  const icons = [
    // 6-spoke asterisk
    <svg key={0} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
      <line x1="32" y1="8" x2="32" y2="56" />
      <line x1="11" y1="20" x2="53" y2="44" />
      <line x1="53" y1="20" x2="11" y2="44" />
    </svg>,
    // Two capsule D shapes
    <svg key={1} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="currentColor">
      <path d="M10 14h10c8 0 12 6 12 18s-4 18-12 18H10V14zm26 0h10c8 0 12 6 12 18s-4 18-12 18H36V14z" />
    </svg>,
    // Three wavy lines
    <svg key={2} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      <path d="M8 20c8-8 16 8 24 0s16 8 24 0" />
      <path d="M8 32c8-8 16 8 24 0s16 8 24 0" />
      <path d="M8 44c8-8 16 8 24 0s16 8 24 0" />
    </svg>,
    // Four diamonds
    <svg key={3} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="currentColor">
      <polygon points="32,6 40,18 32,30 24,18" />
      <polygon points="32,34 40,46 32,58 24,46" />
      <polygon points="14,24 22,32 14,40 6,32" />
      <polygon points="50,24 58,32 50,40 42,32" />
    </svg>,
    // Half sun over three bars
    <svg key={4} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="currentColor">
      <path d="M14 34a18 18 0 0 1 36 0H14z" />
      <rect x="10" y="39" width="44" height="5" rx="2.5" />
      <rect x="14" y="48" width="36" height="5" rx="2.5" />
      <rect x="20" y="57" width="24" height="4" rx="2" />
    </svg>,
    // Two arches
    <svg key={5} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
      <path d="M10 50V28a11 11 0 0 1 22 0v22" />
      <path d="M32 50V28a11 11 0 0 1 22 0v22" />
    </svg>,
    // Four-point sparkle star
    <svg key={6} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="currentColor">
      <path d="M32 4c3 18 10 25 28 28-18 3-25 10-28 28-3-18-10-25-28-28 18-3 25-10 28-28z" />
    </svg>,
    // Circle with cross inside
    <svg key={7} viewBox="0 0 64 64" className="w-[60%] h-[60%]" fill="none" stroke="currentColor" strokeWidth="5.5">
      <circle cx="32" cy="32" r="22" />
      <line x1="32" y1="10" x2="32" y2="54" />
      <line x1="10" y1="32" x2="54" y2="32" />
    </svg>,
  ];
  return icons[idx % icons.length];
}

export default function SimranPortfolio({ data }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const k = data.kolibrie!;
  const brands = data.brands || [];
  const shelf = data.shelf || [];

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-kolibrie", "true");

    // 4-second failsafe so the page never stays hidden
    const failsafe = window.setTimeout(() => {
      html.setAttribute("data-page-ready", "true");
      const wipe = document.querySelector(".k-load-wipe");
      if (wipe) wipe.setAttribute("data-transition-ready", "true");
      document.querySelectorAll("[data-text-reveal], [data-scroll-reveal]").forEach((el) => {
        (el as HTMLElement).style.visibility = "visible";
      });
    }, 4000);

    let lenisInstance: { raf: (t: number) => void; scrollTo: (t: string | HTMLElement, o?: object) => void; on: (e: string, cb: () => void) => void; destroy: () => void } | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let mm: { revert: () => void } | null = null;
    const cleanups: (() => void)[] = [];

    const startEngine = async () => {
      const w = window as unknown as {
        gsap?: any;
        ScrollTrigger?: any;
        SplitText?: any;
        DrawSVGPlugin?: any;
        InertiaPlugin?: any;
        Lenis?: any;
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      // Wait for fonts or 1.5s max
      await Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise((res) => setTimeout(res, 1500)),
      ]);

      html.setAttribute("data-page-ready", "true");

      if (!w.gsap) {
        const wipe = document.querySelector(".k-load-wipe");
        if (wipe) wipe.setAttribute("data-transition-ready", "true");
        return;
      }

      const gsap = w.gsap;
      const ScrollTrigger = w.ScrollTrigger;
      const SplitText = w.SplitText;
      const DrawSVGPlugin = w.DrawSVGPlugin;
      const InertiaPlugin = w.InertiaPlugin;

      try {
        gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, InertiaPlugin);
      } catch {
        // ignore if already registered
      }

      // 6.1 Lenis smooth scroll
      if (!reduced && w.Lenis) {
        lenisInstance = new w.Lenis({ lerp: 0.165, wheelMultiplier: 1.25 });
        (window as any).__simranLenis = lenisInstance;
        lenisInstance?.on("scroll", () => ScrollTrigger?.update());
        tickerFn = (time: number) => lenisInstance?.raf(time * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      }

      // Smooth anchor links
      const onAnchorClick = (e: Event) => {
        const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
        if (!a) return;
        const hash = a.getAttribute("href");
        if (!hash || hash === "#") return;
        const target = hash === "#top" ? document.body : document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        if (lenisInstance && !reduced) {
          lenisInstance.scrollTo(target as HTMLElement, { duration: 1.4 });
        } else {
          (target as HTMLElement).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        }
      };
      document.addEventListener("click", onAnchorClick);
      cleanups.push(() => document.removeEventListener("click", onAnchorClick));

      // 6.2 Load wipe + text reveal
      const wipe = document.querySelector(".k-load-wipe");
      const wipePath = document.querySelector(".k-load-wipe path");
      const mainEl = document.querySelector(".kolibrie-main");

      const initAllInteractive = () => {
        // 6.4 Scroll reveals
        if (!reduced && SplitText && ScrollTrigger) {
          document.querySelectorAll("[data-scroll-reveal-group]").forEach((group) => {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            });
            group.querySelectorAll("[data-scroll-reveal]").forEach((el, idx) => {
              const mode = el.getAttribute("data-scroll-reveal") || "lines";
              const hasHover = el.hasAttribute("data-font-weight-hover") || el.querySelector("[data-font-weight-hover]");
              if (mode === "element") {
                tl.fromTo(el, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out" }, idx * 0.12);
              } else {
                const split = new SplitText(el, {
                  type: mode === "chars" ? "chars,words,lines" : "lines,words",
                  linesClass: "line",
                  charsClass: "char",
                  mask: "lines",
                  autoSplit: !hasHover,
                });
                const targets = mode === "chars" ? split.chars : split.lines;
                gsap.set(el, { visibility: "visible" });
                tl.from(
                  targets,
                  {
                    yPercent: 135,
                    duration: 1,
                    ease: "expo.out",
                    stagger: mode === "chars" ? 0.0175 : 0.07,
                  },
                  idx * 0.12
                );
              }
            });
          });
        }

        // 6.5 Draw underline
        let variantIdx = Math.floor(Math.random() * DRAW_VARIANTS.length);
        document.querySelectorAll("[data-draw-line]").forEach((link) => {
          const box = link.querySelector(".k-draw-box");
          if (!box) return;
          const isAlways = link.getAttribute("data-draw-line") === "always";

          const makeSvg = () => {
            const d = DRAW_VARIANTS[variantIdx % DRAW_VARIANTS.length];
            variantIdx++;
            box.innerHTML = `<svg viewBox="0 0 310 40" preserveAspectRatio="none" style="width:100%;height:100%;overflow:visible"><path d="${d}" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" /></svg>`;
            return box.querySelector("path");
          };

          if (isAlways) {
            const path = makeSvg();
            if (path && DrawSVGPlugin && !reduced) {
              gsap.fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6, delay: 1.3, ease: "power2.inOut" });
            }
            return;
          }

          let activeTween: any = null;
          let activePath: SVGPathElement | null = null;
          const onEnter = () => {
            activePath = makeSvg();
            if (!activePath || !DrawSVGPlugin) return;
            gsap.set(activePath, { drawSVG: "0%" });
            activeTween = gsap.to(activePath, { drawSVG: "100%", duration: 0.5, ease: "power2.inOut" });
          };
          const onLeave = () => {
            if (!activePath || !DrawSVGPlugin) return;
            const pathToErase = activePath;
            const runErase = () => {
              gsap.to(pathToErase, {
                drawSVG: "100% 100%",
                duration: 0.5,
                ease: "power2.inOut",
                onComplete: () => {
                  if (box.contains(pathToErase.closest("svg"))) box.innerHTML = "";
                },
              });
            };
            if (activeTween && activeTween.isActive()) {
              activeTween.eventCallback("onComplete", runErase);
            } else {
              runErase();
            }
          };
          link.addEventListener("mouseenter", onEnter);
          link.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            link.removeEventListener("mouseenter", onEnter);
            link.removeEventListener("mouseleave", onLeave);
          });
        });

        // 6.6 Font weight hover
        if (finePointer && !reduced && SplitText) {
          const setupWeightHover = () => {
            const charsData: { el: HTMLElement; cx: number; cy: number; rest: number; near: number; radius: number; q: (v: number) => void; last: number }[] = [];
            document.querySelectorAll("[data-font-weight-hover]").forEach((el) => {
              if (el.parentElement?.closest("[data-font-weight-hover]")) return;
              if (!el.querySelector(".char")) {
                new SplitText(el, { type: "chars,words", charsClass: "char", autoSplit: false });
              }
              el.querySelectorAll(".char").forEach((ch) => {
                const cEl = ch as HTMLElement;
                const holder = cEl.closest("[data-font-weight-hover]") as HTMLElement | null;
                const rest = Number(holder?.getAttribute("data-fw-rest") ?? 700);
                const near = Number(holder?.getAttribute("data-fw-near") ?? 200);
                const radius = Number(holder?.getAttribute("data-fw-radius") ?? 400);
                const isAlt = Boolean(cEl.closest(".k-alt-word"));
                cEl.style.setProperty("--wght", String(rest));
                cEl.style.fontVariationSettings = isAlt
                  ? `"wght" var(--wght), "wdth" 87.5, "opsz" 120`
                  : `"wght" var(--wght), "wdth" 72`;
                const r = cEl.getBoundingClientRect();
                charsData.push({
                  el: cEl,
                  cx: r.left + r.width / 2 + window.scrollX,
                  cy: r.top + r.height / 2 + window.scrollY,
                  rest,
                  near,
                  radius,
                  q: gsap.quickTo(cEl, "--wght", { duration: 0.4, ease: "power2.out" }),
                  last: rest,
                });
              });
            });

            let px = -9999;
            let py = -9999;
            let lastScrollY = window.scrollY;

            const remeasure = () => {
              const dy = window.scrollY - lastScrollY;
              py += dy;
              lastScrollY = window.scrollY;
              charsData.forEach((d) => {
                const r = d.el.getBoundingClientRect();
                d.cx = r.left + r.width / 2 + window.scrollX;
                d.cy = r.top + r.height / 2 + window.scrollY;
              });
            };
            const onMove = (e: PointerEvent) => {
              px = e.pageX;
              py = e.pageY;
            };
            const tick = () => {
              charsData.forEach((d) => {
                const dist = Math.hypot(px - d.cx, py - d.cy);
                const f = dist >= d.radius ? 0 : 1 - dist / d.radius;
                const lo = Math.min(d.rest, d.near);
                const hi = Math.max(d.rest, d.near);
                const target = Math.min(hi, Math.max(lo, d.rest + (d.near - d.rest) * f));
                if (Math.abs(target - d.last) >= 1) {
                  d.last = target;
                  d.q(target);
                }
              });
            };
            window.addEventListener("pointermove", onMove);
            window.addEventListener("scroll", remeasure, { passive: true });
            window.addEventListener("resize", remeasure);
            gsap.ticker.add(tick);
            cleanups.push(() => {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("scroll", remeasure);
              window.removeEventListener("resize", remeasure);
              gsap.ticker.remove(tick);
            });
          };
          window.setTimeout(setupWeightHover, 500);
        }

        // 6.7 Hero cursor card (desktop >= 992px & fine pointer)
        const heroEl = document.querySelector("[data-cursor-cards]") as HTMLElement | null;
        const cardEl = heroEl?.querySelector(".k-cursor-card") as HTMLElement | null;
        const mediaEl = cardEl?.querySelector(".k-cursor-card-media") as HTMLElement | null;
        if (heroEl && cardEl && mediaEl && window.innerWidth >= 992 && finePointer) {
          gsap.set(cardEl, { autoAlpha: 0 });
          const qX = gsap.quickTo(cardEl, "x", { duration: 1, ease: "power4" });
          const qY = gsap.quickTo(cardEl, "y", { duration: 1, ease: "power4" });
          const qRot = gsap.quickTo(cardEl, "rotation", { duration: 1, ease: "power4" });
          const qMX = gsap.quickTo(mediaEl, "xPercent", { duration: 0.6, ease: "power2" });
          const qMY = gsap.quickTo(mediaEl, "yPercent", { duration: 0.7, ease: "power2" });
          const items = Array.from(mediaEl.querySelectorAll(".k-cursor-card-item"));
          let activeCardIdx = 0;
          let firstMove = true;
          let lastX = 0;
          let lastY = 0;
          let travel = 0;
          let settleTimer = 0;

          const onHeroMove = (e: MouseEvent) => {
            if ((e.target as HTMLElement).closest("a, button")) {
              gsap.to(cardEl, { autoAlpha: 0, duration: 0.25, ease: "power2.out" });
              return;
            }
            const heroTop = heroEl.getBoundingClientRect().top;
            const x = e.clientX - window.innerWidth / 2;
            const y = e.clientY - window.innerHeight / 2 - heroTop;

            if (firstMove) {
              firstMove = false;
              lastX = x;
              lastY = y;
              gsap.set(cardEl, { x, y });
              gsap.to(cardEl, { autoAlpha: 1, duration: 0.3 });
              return;
            }
            gsap.to(cardEl, { autoAlpha: 1, duration: 0.25, overwrite: "auto" });
            const dx = (x - lastX) / 2;
            const dy = (y - lastY) / 2;
            qX(x);
            qY(y);
            qRot((x - lastX) / 4);
            qMX(-Math.max(-8, Math.min(8, dx)));
            qMY(-Math.max(-8, Math.min(8, dy)));

            travel += Math.abs(dx) + Math.abs(dy);
            if (travel > 300 && items.length > 0) {
              travel = 0;
              items[activeCardIdx]?.classList.remove("on");
              activeCardIdx = (activeCardIdx + 1) % items.length;
              items[activeCardIdx]?.classList.add("on");
            }
            lastX = x;
            lastY = y;
            window.clearTimeout(settleTimer);
            settleTimer = window.setTimeout(() => {
              qRot(0);
              qMX(0);
              qMY(0);
            }, 66);
          };
          const onHeroLeave = () => {
            firstMove = true;
            travel = 0;
            gsap.to(cardEl, { autoAlpha: 0, duration: 0.3 });
          };
          heroEl.addEventListener("mousemove", onHeroMove);
          heroEl.addEventListener("mouseleave", onHeroLeave);
          cleanups.push(() => {
            heroEl.removeEventListener("mousemove", onHeroMove);
            heroEl.removeEventListener("mouseleave", onHeroLeave);
          });
        }

        // 6.8 Client marquee
        const marqueeWrap = document.querySelector(".k-marquee-wrap") as HTMLElement | null;
        const marqueeScroll = marqueeWrap?.querySelector(".k-marquee-scroll") as HTMLElement | null;
        const firstCol = marqueeScroll?.querySelector(".k-marquee-collection") as HTMLElement | null;
        if (marqueeWrap && marqueeScroll && firstCol && !reduced) {
          const clone1 = firstCol.cloneNode(true) as HTMLElement;
          const clone2 = firstCol.cloneNode(true) as HTMLElement;
          marqueeScroll.appendChild(clone1);
          marqueeScroll.appendChild(clone2);
          const cols = Array.from(marqueeScroll.querySelectorAll(".k-marquee-collection"));
          const factor = window.innerWidth <= 479 ? 0.25 : window.innerWidth <= 991 ? 0.5 : 1;
          const dur = 30 * (firstCol.offsetWidth / Math.max(1, window.innerWidth)) * factor;
          gsap.set(cols, { xPercent: -100 });
          const loop = gsap.to(cols, {
            xPercent: -200,
            repeat: -1,
            duration: Math.max(8, dur),
            ease: "none",
          });
          loop.totalProgress(0.5);

          ScrollTrigger?.create({
            trigger: marqueeWrap,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self: any) => {
              loop.timeScale(self.direction === 1 ? 1 : -1);
            },
          });
          gsap.fromTo(
            marqueeScroll,
            { x: "10vw" },
            {
              x: "-10vw",
              ease: "none",
              scrollTrigger: {
                trigger: marqueeWrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0,
              },
            }
          );
        }

        // 6.9 Latest drops 3D stack (desktop >= 992px)
        const dropsSection = document.querySelector("[data-featured-stack]") as HTMLElement | null;
        const dropsPin = dropsSection?.querySelector(".k-drops-pin") as HTMLElement | null;
        const dropsStack = dropsSection?.querySelector(".k-drops-stack") as HTMLElement | null;
        const dropsBadge = dropsSection?.querySelector(".k-drops-badge") as HTMLElement | null;
        const slides = Array.from(dropsSection?.querySelectorAll(".k-drop-slide") || []) as HTMLElement[];
        if (dropsSection && dropsPin && dropsStack && slides.length > 1 && window.innerWidth >= 992 && ScrollTrigger) {
          const count = slides.length;
          slides.forEach((sl, b) => {
            gsap.set(sl, { z: -b * 120, y: -b * 40, zIndex: count - b, autoAlpha: 1 });
          });

          const stackTl = gsap.timeline({ paused: true });
          for (let b = 0; b < count - 1; b++) {
            stackTl.to(
              slides[b],
              { y: `+=${window.innerHeight * 0.9}`, duration: 1, ease: "power2.in" },
              b
            );
            stackTl.to(slides[b], { autoAlpha: 0, duration: 0.25, ease: "none" }, b + 0.7);
            for (let j = b + 1; j < count; j++) {
              const C = j - (b + 1);
              stackTl.to(slides[j], { z: -C * 120, y: -C * 40, duration: 1, ease: "none" }, b);
            }
          }
          if (dropsBadge) {
            stackTl.to(dropsBadge, { rotation: 180, duration: count - 1, ease: "none" }, 0);
          }

          ScrollTrigger.create({
            trigger: dropsSection,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.2 * (count - 1)}`,
            pin: dropsPin,
            pinSpacing: true,
            scrub: 0.3,
            refreshPriority: 1,
            invalidateOnRefresh: true,
            onUpdate: (self: any) => {
              stackTl.progress(self.progress);
            },
          });

          if (!reduced && finePointer) {
            const qRX = gsap.quickTo(dropsStack, "rotationX", { duration: 0.6, ease: "power3" });
            const qRY = gsap.quickTo(dropsStack, "rotationY", { duration: 0.6, ease: "power3" });
            const onPinMove = (e: MouseEvent) => {
              const r = dropsPin.getBoundingClientRect();
              qRX(-((e.clientY - r.top) / r.height - 0.5) * 6);
              qRY(((e.clientX - r.left) / r.width - 0.5) * 10);
            };
            const onPinLeave = () => {
              qRX(0);
              qRY(0);
            };
            dropsPin.addEventListener("mousemove", onPinMove);
            dropsPin.addEventListener("mouseleave", onPinLeave);
            cleanups.push(() => {
              dropsPin.removeEventListener("mousemove", onPinMove);
              dropsPin.removeEventListener("mouseleave", onPinLeave);
            });
          }
        }

        // 6.10 "View case →" cursor label
        const cmWrap = document.querySelector(".k-cursor-marquee") as HTMLElement | null;
        if (cmWrap && finePointer) {
          const qCX = gsap.quickTo(cmWrap, "x", { duration: 0.4, ease: "power3" });
          const qCY = gsap.quickTo(cmWrap, "y", { duration: 0.4, ease: "power3" });
          let cmFirst = true;
          let cmActiveEl: Element | null = null;
          let pauseTimer = 0;

          const checkCM = (x: number, y: number) => {
            const el = document.elementFromPoint(x, y)?.closest("[data-cursor-marquee-text]") ?? null;
            if (el !== cmActiveEl) {
              cmActiveEl = el;
              if (el) {
                window.clearTimeout(pauseTimer);
                const text = el.getAttribute("data-cursor-marquee-text") || "View case →";
                cmWrap.querySelectorAll(".k-cursor-marquee-span").forEach((sp) => {
                  sp.textContent = text;
                });
                cmWrap.style.setProperty("--marquee-dur", `${Math.max(1.2, text.length / 5)}s`);
                cmWrap.setAttribute("data-cursor-marquee-running", "true");
                cmWrap.setAttribute("data-cursor-marquee-status", "active");
              } else {
                cmWrap.setAttribute("data-cursor-marquee-status", "not-active");
                pauseTimer = window.setTimeout(() => {
                  cmWrap.setAttribute("data-cursor-marquee-running", "false");
                }, 400);
              }
            }
          };

          let lastX = 0;
          let lastY = 0;
          const onPMove = (e: PointerEvent) => {
            lastX = e.clientX;
            lastY = e.clientY;
            if (cmFirst) {
              cmFirst = false;
              gsap.set(cmWrap, { x: lastX, y: lastY });
            } else {
              qCX(lastX);
              qCY(lastY);
            }
            checkCM(lastX, lastY);
          };
          const onPScroll = () => checkCM(lastX, lastY);
          window.addEventListener("pointermove", onPMove);
          window.addEventListener("scroll", onPScroll, { passive: true });
          cleanups.push(() => {
            window.removeEventListener("pointermove", onPMove);
            window.removeEventListener("scroll", onPScroll);
          });
        }

        // 6.11 Team photo parallax
        const flockSection = document.querySelector(".k-flock-section") as HTMLElement | null;
        if (flockSection && !reduced && ScrollTrigger) {
          const matchMedia = gsap.matchMedia();
          mm = matchMedia;
          matchMedia.add(
            {
              desktop: "(min-width: 992px)",
              tablet: "(min-width: 480px) and (max-width: 991px)",
              mobile: "(max-width: 479px)",
            },
            (context: any) => {
              const { desktop, tablet } = context.conditions;
              const kFactor = desktop ? 1 : tablet ? 0.5 : 0.3;
              const dist = 320 * kFactor;
              flockSection.querySelectorAll("[data-speed]").forEach((card) => {
                const speed = Number(card.getAttribute("data-speed") || 1);
                gsap.fromTo(
                  card,
                  { y: dist * speed },
                  {
                    y: -dist * speed,
                    ease: "none",
                    scrollTrigger: {
                      trigger: flockSection,
                      start: "clamp(top bottom)",
                      end: "clamp(bottom top)",
                      scrub: true,
                      invalidateOnRefresh: true,
                      refreshPriority: -1,
                    },
                  }
                );
              });
            }
          );
        }

        // 6.12 Momentum hover (InertiaPlugin)
        if (flockSection && finePointer && !reduced && InertiaPlugin) {
          let prevX = 0;
          let prevY = 0;
          let vx = 0;
          let vy = 0;
          let curX = 0;
          let curY = 0;
          const onFlockMove = (e: PointerEvent) => {
            curX = e.clientX;
            curY = e.clientY;
          };
          const velTick = () => {
            vx = curX - prevX;
            vy = curY - prevY;
            prevX = curX;
            prevY = curY;
          };
          flockSection.addEventListener("pointermove", onFlockMove);
          gsap.ticker.add(velTick);
          cleanups.push(() => {
            flockSection.removeEventListener("pointermove", onFlockMove);
            gsap.ticker.remove(velTick);
          });

          flockSection.querySelectorAll("[data-momentum]").forEach((target) => {
            const onEnter = () => {
              const r = target.getBoundingClientRect();
              const F = curX - (r.left + r.width / 2);
              const R = curY - (r.top + r.height / 2);
              const dist = Math.hypot(F, R) || 1;
              const torque = (F * vy - R * vx) / dist;
              gsap.to(target, {
                inertia: {
                  x: { velocity: Math.max(-1080, Math.min(1080, vx * 30)), end: 0 },
                  y: { velocity: Math.max(-1080, Math.min(1080, vy * 30)), end: 0 },
                  rotation: { velocity: Math.max(-60, Math.min(60, torque * 20)), end: 0 },
                  resistance: 200,
                },
              });
            };
            target.addEventListener("pointerenter", onEnter);
            cleanups.push(() => target.removeEventListener("pointerenter", onEnter));
          });
        }

        // 6.13 Page theme switch
        if (ScrollTrigger) {
          document.querySelectorAll("[data-page-theme]").forEach((el) => {
            const themeVal = el.getAttribute("data-page-theme") || "dark";
            ScrollTrigger.create({
              trigger: el,
              start: "top 55%",
              end: "bottom 45%",
              refreshPriority: -1,
              onToggle: (self: any) => {
                if (self.isActive) html.setAttribute("data-theme", themeVal);
                else html.removeAttribute("data-theme");
              },
            });
          });
        }
      };

      if (reduced) {
        if (wipe) wipe.setAttribute("data-transition-ready", "true");
        initAllInteractive();
        return;
      }

      const tl = gsap.timeline();
      if (mainEl) gsap.set(mainEl, { autoAlpha: 0 });
      if (wipePath && DrawSVGPlugin) {
        gsap.set(wipePath, { drawSVG: "0% 100%", strokeWidth: "30%" });
      }
      tl.addLabel("reveal", 0.4);
      if (mainEl) {
        tl.to(mainEl, { autoAlpha: 1, duration: 0.01 }, "reveal");
      }
      tl.add(() => {
        // 6.3 Hero text reveal
        if (SplitText) {
          document.querySelectorAll("[data-text-reveal]").forEach((el) => {
            const mode = el.getAttribute("data-text-reveal") || "chars";
            const hasHover = el.hasAttribute("data-font-weight-hover") || el.querySelector("[data-font-weight-hover]");
            const split = new SplitText(el, {
              type: mode === "chars" ? "chars,words,lines" : "lines,words",
              linesClass: "line",
              charsClass: "char",
              mask: "lines",
              autoSplit: !hasHover,
            });
            gsap.set(el, { visibility: "visible" });
            gsap.from(mode === "chars" ? split.chars : split.lines, {
              yPercent: 135,
              duration: 1,
              delay: 0.6,
              ease: "expo.out",
              stagger: mode === "chars" ? 0.0175 : 0.07,
            });
          });
        }
        initAllInteractive();
      }, "reveal");

      if (wipePath && DrawSVGPlugin) {
        tl.to(
          wipePath,
          {
            drawSVG: "100% 100%",
            strokeWidth: "5%",
            duration: 1.25,
            ease: "power1.inOut",
            onComplete: () => {
              if (wipe) wipe.setAttribute("data-transition-ready", "true");
            },
          },
          "reveal"
        );
      } else if (wipe) {
        wipe.setAttribute("data-transition-ready", "true");
      }
    };

    startEngine();

    return () => {
      window.clearTimeout(failsafe);
      html.removeAttribute("data-kolibrie");
      html.removeAttribute("data-theme");
      html.removeAttribute("data-page-ready");
      if (tickerFn && (window as any).gsap) (window as any).gsap.ticker.remove(tickerFn);
      lenisInstance?.destroy();
      mm?.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={rootRef} id="top">
      {/* 5.1 Load Wipe */}
      <div className="k-load-wipe" aria-hidden="true">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001"
            fill="none"
            stroke="#1B4D3E"
            strokeWidth="0"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* 5.2 Cursor Label ("View case →") */}
      <div
        className="k-cursor-marquee"
        data-cursor-marquee-status="not-active"
        data-cursor-marquee-running="false"
        aria-hidden="true"
      >
        <div className="k-cursor-marquee-card">
          <div className="k-cursor-marquee-track">
            <span className="k-cursor-marquee-span">View case →</span>
            <span className="k-cursor-marquee-span k-cursor-marquee-span-clone">View case →</span>
          </div>
        </div>
      </div>

      {/* 5.3 Fixed Nav */}
      <nav className="k-nav" aria-label="Primary">
        <a href="#top" className="k-logo">
          {k.wordmark}
        </a>

        <div className="k-nav-pill">
          {data.nav.links.map((link) => (
            <a key={link.href + link.label} href={link.href} className="k-nav-link" data-draw-line="">
              <span>{link.label}</span>
              <span className="k-draw-box" aria-hidden="true" />
            </a>
          ))}
        </div>

        <a href={data.nav.cta.href} className="k-nav-contact">
          <span className="k-nav-dot" />
          <span>{data.nav.cta.label}</span>
        </a>
      </nav>

      <main className="kolibrie-main">
        {/* 5.4 Hero */}
        <section className="k-hero" data-cursor-cards="">
          {k.heroVideoUrl ? (
            <video
              className="k-hero-bg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={k.heroPosterUrl}
              aria-hidden="true"
            >
              <source src={k.heroVideoUrl} type="video/mp4" />
            </video>
          ) : (
            <img src={k.heroPosterUrl} alt="" className="k-hero-bg" aria-hidden="true" />
          )}

          {/* 8-Photo Cursor Card */}
          <div className="k-cursor-card" aria-hidden="true">
            <div className="k-cursor-card-media">
              {k.heroCards.map((card, i) => (
                <div key={card.id} className={`k-cursor-card-item ${i === 0 ? "on" : ""}`}>
                  <img src={card.image} alt={card.label} />
                </div>
              ))}
            </div>
          </div>

          <div className="k-hero-content">
            <h1
              className="k-hero-h1"
              data-text-reveal="chars"
              data-font-weight-hover=""
              data-fw-rest="700"
              data-fw-near="200"
              data-fw-radius="400"
            >
              {k.heroTop}
              <br />
              {k.heroBottomPrefix}{" "}
              <span
                className="k-alt-word"
                data-font-weight-hover=""
                data-fw-rest="300"
                data-fw-near="800"
                data-fw-radius="400"
              >
                {k.heroBottomAccent}
              </span>
            </h1>

            <a href="#work" className="k-hero-link" data-draw-line="always">
              <span>{k.heroLinkLabel}</span>
              <span className="k-draw-box" aria-hidden="true" />
              <span className="k-arrow-box" aria-hidden="true">
                <span className="k-arrow-track">
                  <span className="k-arrow-copy">
                    <svg width="14" height="13" viewBox="0 0 14 13" fill="#FCE8EE">
                      <path d="M12.94 5.7 9.95 8 6.9 10.37l.84 1.86V0h-2.55v12.23l.85-1.86L3 8 0 5.7V9.05l6.47 4.95 6.47-4.95z" />
                    </svg>
                  </span>
                  <span className="k-arrow-copy k-arrow-copy-clone">
                    <svg width="14" height="13" viewBox="0 0 14 13" fill="#FCE8EE">
                      <path d="M12.94 5.7 9.95 8 6.9 10.37l.84 1.86V0h-2.55v12.23l.85-1.86L3 8 0 5.7V9.05l6.47 4.95 6.47-4.95z" />
                    </svg>
                  </span>
                </span>
              </span>
            </a>
          </div>

          {/* Client / Brand Marquee */}
          <div className="k-marquee-wrap" aria-hidden="true">
            <div className="k-marquee-scroll">
              <div className="k-marquee-collection">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div key={idx} className="k-marquee-item">
                    <MarqueeIcon idx={idx} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5.5 Latest Drops (Pinned 3D Stack) */}
        <section id="work" className="k-drops-section" data-featured-stack="">
          <div className="k-drops-pin">
            <div className="k-drops-left" data-scroll-reveal-group="">
              <p className="k-eyebrow-s max-w-[26rem]" data-scroll-reveal="lines">
                {k.drops.eyebrow}
              </p>
              <h2
                className="k-section-h2"
                data-scroll-reveal="chars"
                data-font-weight-hover=""
                data-fw-rest="700"
                data-fw-near="200"
                data-fw-radius="400"
              >
                {k.drops.headline}{" "}
                <span
                  className="k-alt-word"
                  data-font-weight-hover=""
                  data-fw-rest="300"
                  data-fw-near="800"
                  data-fw-radius="400"
                >
                  {k.drops.headlineAccent}
                </span>
              </h2>
            </div>

            <div className="k-drops-stage">
              <div className="k-drops-stack">
                {k.drops.cards.map((card) => (
                  <a
                    key={card.id}
                    href={card.href}
                    className="k-drop-slide"
                    data-cursor-marquee-text="View case →"
                  >
                    <div
                      className="k-drop-frame"
                      style={{ backgroundColor: FRAME_COLORS[card.color] || "var(--tomato)" }}
                    >
                      <img src={card.image} alt={card.title} loading="lazy" />
                      <div className="k-drop-grad" />
                      <span className="k-drop-title">{card.title}</span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Rotating Tomato Sun Badge */}
              <div className="k-drops-badge" aria-hidden="true">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle cx="100" cy="100" r="98" fill="#1B4D3E" />
                  <defs>
                    <path
                      id="kBadgeCircle"
                      d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
                    />
                  </defs>
                  <text
                    fill="#FCE8EE"
                    fontFamily="Archivo, sans-serif"
                    fontWeight="800"
                    fontSize="24"
                    style={{ fontVariationSettings: '"wght" 800, "wdth" 80' }}
                  >
                    <textPath href="#kBadgeCircle" textLength="436" lengthAdjust="spacing">
                      {k.drops.badgeText}
                    </textPath>
                  </text>
                  <g stroke="#FCE8EE" strokeWidth="5" strokeLinecap="round" fill="none">
                    <circle cx="100" cy="100" r="17" />
                    <line x1="100" y1="68" x2="100" y2="75" />
                    <line x1="100" y1="125" x2="100" y2="132" />
                    <line x1="68" y1="100" x2="75" y2="100" />
                    <line x1="125" y1="100" x2="132" y2="100" />
                    <line x1="77" y1="77" x2="82" y2="82" />
                    <line x1="118" y1="118" x2="123" y2="123" />
                    <line x1="123" y1="77" x2="118" y2="82" />
                    <line x1="82" y1="118" x2="77" y2="123" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Hospitality Brand Selector + Leon Vasari 3D VHS Portfolio Shelf */}
        <VhsPortfolioShelf brands={brands} items={shelf} />

        {/* 5.6 Meet the Journey / Flock (Dark Theme, Sticky Title, 12 Parallax Cards) */}
        <section id="about" className="k-flock-section" data-page-theme="dark">
          <div className="k-flock-sticky">
            <div className="k-flock-title-box" data-scroll-reveal-group="">
              <div className="k-flock-stamp" data-momentum="">
                <svg viewBox="0 0 220 130" className="w-full h-auto">
                  <ellipse cx="110" cy="65" rx="104" ry="58" fill="#FCE8EE" stroke="#1B4D3E" strokeWidth="10" />
                  <text
                    x="110"
                    y="80"
                    textAnchor="middle"
                    fill="#1B4D3E"
                    fontFamily="Yellowtail, cursive"
                    fontSize="54"
                    transform="rotate(-8 110 65)"
                  >
                    {k.flock.stampText}
                  </text>
                </svg>
              </div>

              <p className="k-eyebrow-m" data-scroll-reveal="lines">
                {k.flock.eyebrow}
              </p>

              <h2
                className="k-team-h2"
                data-scroll-reveal="chars"
                data-font-weight-hover=""
                data-fw-rest="700"
                data-fw-near="200"
                data-fw-radius="400"
              >
                <span
                  className="k-alt-word"
                  data-font-weight-hover=""
                  data-fw-rest="300"
                  data-fw-near="800"
                  data-fw-radius="400"
                >
                  {k.flock.headlinePrefix}
                </span>{" "}
                {k.flock.headlineBold}{" "}
                <span
                  className="k-alt-word"
                  data-font-weight-hover=""
                  data-fw-rest="300"
                  data-fw-near="800"
                  data-fw-radius="400"
                >
                  {k.flock.headlineSuffix}
                </span>
              </h2>

              <p className="k-paragraph max-w-[26rem]" data-scroll-reveal="element">
                {k.flock.paragraph}
              </p>

              {/* Contact & Admin Links */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-2" data-scroll-reveal="element">
                <a
                  href={`mailto:${data.site.social.email}`}
                  className="px-4 py-2 rounded-full bg-[#1B4D3E] text-[#FCE8EE] text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  {data.site.social.email}
                </a>
                <a
                  href={`tel:${data.site.social.whatsapp.replace(/\s+/g, "")}`}
                  className="px-4 py-2 rounded-full border border-[#FCE8EE]/35 text-[#FCE8EE] text-xs font-bold uppercase tracking-wider hover:bg-[#FCE8EE]/10 transition-colors"
                >
                  {data.site.social.whatsapp}
                </a>
              </div>
            </div>
          </div>

          {/* 12 Parallax Photo Cards */}
          <div className="k-flock-photos">
            {k.flock.cards.map((card, i) => {
              const sideCount = k.flock.cards.slice(0, i + 1).filter((c) => c.side === card.side).length;
              const parity = sideCount % 2 === 1 ? "odd" : "even";
              const posStyle: React.CSSProperties = {
                top: card.top,
                width: card.width,
                transform: `rotate(${card.rotate}deg)`,
                ...(card.side === "left" ? { left: card.offset } : { right: card.offset }),
              };
              return (
                <div
                  key={card.id}
                  className="k-flock-card"
                  data-side={card.side}
                  data-parity={parity}
                  data-speed={card.speed}
                  data-momentum=""
                  style={posStyle}
                >
                  <div className="k-flock-photo">
                    <img src={card.image} alt={card.label} loading="lazy" />
                  </div>
                  {card.isCaption ? (
                    <span className="k-flock-caption">{card.label}</span>
                  ) : (
                    <span
                      className="k-flock-sticker"
                      style={{ "--sticker-rot": `${card.labelRotate}deg` } as React.CSSProperties}
                    >
                      {card.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="bg-[#133122] text-[#FCE8EE]/75 px-6 py-8 border-t border-[#FCE8EE]/15 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-widest">
          <span>{data.footer.copy}</span>
          <span>{data.footer.note}</span>
          <a href="/zavi" className="text-[#F8C8DC] hover:underline">
            Admin Login
          </a>
        </footer>
      </main>
    </div>
  );
}
