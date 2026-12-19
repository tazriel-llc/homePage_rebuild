"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useIsDesktop } from "@/hooks/use-media-query";
import { liveServices } from "@/content/site";

/**
 * ZajnoHorizontalTicker — Recreates motion.zajno.com's `#resources` (#F4F1EC paper):
 * Giant heading with oversized → arrows + horizontal-scrolling card track divided by
 * a vertical serif quote ticker ("DEDICATED BENCH. ZERO DEFLECTION.").
 */
export default function ZajnoHorizontalTicker() {
  const root = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const cinematic = isDesktop && !reduced;

  useGSAP(
    () => {
      if (!cinematic || !root.current || !trackRef.current) return;

      const track = trackRef.current;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${Math.max(1200, getScrollAmount())}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root, dependencies: [cinematic] },
  );

  return (
    <section
      ref={root}
      id="directory"
      data-field="paper"
      className="relative overflow-hidden bg-paper text-ink"
    >
      <div className="mx-auto max-w-frame px-gutter pt-24 pb-10 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              06 // Seven Pillars Directory
            </span>
            <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5.4rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-ink">
              SEVEN DISCIPLINES. ONE STANDARD.
            </h2>
          </div>

          <div className="hidden items-center gap-3 font-display text-5xl text-ink/30 lg:flex" aria-hidden>
            <span>→</span>
            <span>→</span>
            <span>→</span>
          </div>
        </div>
      </div>

      {/* Horizontal Card Track (pinned on desktop, clean grid/scroll on mobile) */}
      <div className="pb-24 pt-6">
        <div
          ref={trackRef}
          className="grid gap-6 px-gutter sm:grid-cols-2 lg:flex lg:w-max lg:items-stretch lg:gap-8 lg:px-gutter"
        >
          {liveServices.slice(0, 3).map((svc, idx) => (
            <DirectoryCard key={svc.slug} svc={svc} num={`0${idx + 1}`} />
          ))}

          {/* Zajno-style Vertical Serif Quote Divider */}
          <div className="hidden items-center justify-center border-x border-line-paper px-10 lg:flex">
            <p className="font-display text-2xl uppercase tracking-[0.18em] text-ink/70 [writing-mode:vertical-rl] rotate-180">
              DEDICATED BENCH · ZERO DEFLECTION
            </p>
          </div>

          {liveServices.slice(3).map((svc, idx) => (
            <DirectoryCard key={svc.slug} svc={svc} num={`0${idx + 4}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DirectoryCard({
  svc,
  num,
}: {
  svc: (typeof liveServices)[number];
  num: string;
}) {
  return (
    <Link
      href={`/${svc.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-line-paper bg-paper-sunk p-8 transition-colors duration-300 hover:border-ink hover:bg-white lg:w-[360px] lg:shrink-0"
    >
      <div>
        <div className="flex items-center justify-between font-mono text-micro text-muted-paper">
          <span className="font-semibold text-accent">{num} //</span>
          <span className="uppercase tracking-wider">{svc.discipline}</span>
        </div>

        <h3 className="mt-6 font-display text-3xl font-normal leading-tight text-ink">
          {svc.name}
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-muted-paper">
          {svc.summary}
        </p>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-line-paper pt-5 font-mono text-xs uppercase tracking-wider text-ink">
        <span>View Practice</span>
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-1.5"
        >
          →
        </span>
      </div>
    </Link>
  );
}
