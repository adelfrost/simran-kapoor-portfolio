"use client";

import LightRays from "./LightRays";

/**
 * Fixed, page-wide atmospheric light layer that sits BEHIND the content
 * (z-0; content is wrapped in z-10). The hero section is opaque and covers it,
 * so the rays read across every section below the hero. Rays tilt toward the
 * cursor (followMouse), giving the whole page subtle cursor tracking.
 */
export default function GlobalRays() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden>
      <LightRays
        raysOrigin="top-center"
        raysColor="#d9c08a"
        raysSpeed={0.85}
        lightSpread={1.15}
        rayLength={2.4}
        pulsating
        followMouse
        mouseInfluence={0.14}
        noiseAmount={0.05}
        distortion={0.05}
        className="opacity-[0.55]"
      />
      {/* legibility scrim — keeps text crisp where rays cross it */}
      <div className="absolute inset-0 bg-[radial-gradient(130%_90%_at_50%_-10%,transparent_30%,rgba(11,10,8,0.5)_78%)]" />
    </div>
  );
}
