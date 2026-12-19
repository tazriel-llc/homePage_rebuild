"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * ZajnoPillBanners — Recreates motion.zajno.com's `section-techniques` (#020035 ink):
 * Three oversized, slightly tilted #F4F1EC pill banners that counter-slide on scroll.
 */
export default function ZajnoPillBanners() {
  const root = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !root.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      if (row1Ref.current) tl.fromTo(row1Ref.current, { xPercent: -6 }, { xPercent: 6, ease: "none" }, 0);
      if (row2Ref.current) tl.fromTo(row2Ref.current, { xPercent: 6 }, { xPercent: -6, ease: "none" }, 0);
      if (row3Ref.current) tl.fromTo(row3Ref.current, { xPercent: -5 }, { xPercent: 5, ease: "none" }, 0);
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      id="architecture"
      data-field="ink"
      className="relative overflow-hidden border-b border-line bg-ink py-24 text-paper sm:py-36"
    >
      <div className="mx-auto max-w-frame px-gutter pb-12">
        <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
          04 // Operational Architecture
        </span>
      </div>

      {/* Three Oversized Tilted Pill Banners */}
      <div className="flex flex-col items-center gap-5 sm:gap-7">
        <div
          ref={row1Ref}
          className="-rotate-2 rounded-full bg-paper px-10 py-4 text-ink shadow-xl sm:px-20 sm:py-6"
        >
          <span className="font-display text-[clamp(2.5rem,7.5vw,6.8rem)] uppercase leading-none tracking-[-0.03em]">
            EMBEDDED
          </span>
        </div>

        <div
          ref={row2Ref}
          className="rotate-[1.5deg] rounded-full border border-paper/30 bg-ink-raised px-10 py-4 text-paper shadow-xl sm:px-20 sm:py-6"
        >
          <span className="font-display text-[clamp(2.5rem,7.5vw,6.8rem)] uppercase leading-none tracking-[-0.03em]">
            SOVEREIGN
          </span>
        </div>

        <div
          ref={row3Ref}
          className="-rotate-[1.5deg] rounded-full bg-paper px-10 py-4 text-ink shadow-xl sm:px-20 sm:py-6"
        >
          <span className="font-display text-[clamp(2.5rem,7.5vw,6.8rem)] uppercase leading-none tracking-[-0.03em]">
            ENGINEERING
          </span>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-2xl px-gutter text-center">
        <p className="text-body-l text-muted">
          Seven specialized disciplines engineered to integrate into your
          existing tooling, governance, and delivery cadence without friction.
        </p>
      </div>
    </section>
  );
}
