"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { company } from "@/content/site";

const HEADLINE = "ENGINEERING & OPERATIONS THAT WORK LIKE PART OF YOURS.";

/**
 * ZajnoHero — Recreates motion.zajno.com's iconic Hero architecture for Tazriel:
 * - Pinned 1px horizontal hairline with centered outlined circle + traveling #ED4C00 dot
 * - Lead thesis above
 * - Giant display H1 with per-character scroll opacity reveal
 */
export default function ZajnoHero() {
  const root = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !root.current) return;

      const chars = charsRef.current.filter(Boolean) as HTMLSpanElement[];
      if (chars.length) {
        gsap.set(chars, { opacity: 0.22 });
        gsap.to(chars, {
          opacity: 1,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom 65%",
            scrub: 0.6,
          },
        });
      }

      if (dotRef.current) {
        gsap.fromTo(
          dotRef.current,
          { xPercent: -50, left: "50%" },
          {
            left: "88%",
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      }
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      id="hero"
      data-field="ink"
      className="relative min-h-[135svh] border-b border-line bg-ink px-gutter pb-24 pt-36 text-paper sm:pt-44"
    >
      {/* Subtle depth bloom */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 size-[55vw] rounded-full opacity-20 blur-[140px]"
        style={{
          background: "radial-gradient(circle, var(--color-depth) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-frame">
        {/* Top Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-10 font-mono text-micro uppercase tracking-[0.2em] text-muted">
          <span className="flex items-center gap-2.5 text-paper">
            <span className="size-1.5 rounded-full bg-accent" />
            <span>01 // Sovereign Operations</span>
          </span>
          <span>Springfield · Addis Ababa · Skopje</span>
        </div>

        {/* Sticky 1px Horizontal Hairline with Centered Circle + Traveling Dot */}
        <div className="sticky top-24 z-20 my-6 flex items-center">
          <div className="relative h-px w-full bg-line">
            {/* Centered 1px-outlined circle */}
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/40 bg-ink"
            />
            {/* Traveling #ED4C00 dot */}
            <span
              ref={dotRef}
              aria-hidden
              className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
            />
          </div>
        </div>

        {/* Lead Statement */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-body-l text-muted lg:col-span-6">
            {company.description} Zero rotational call-center pools — only senior
            practitioners embedded directly into your Slack, Jira, and GitHub rituals.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full border border-paper/30 bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white"
            >
              <span>Start a conversation</span>
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium text-paper transition-colors duration-300 hover:border-paper/50"
            >
              <span>Explore 7 disciplines</span>
            </Link>
          </div>
        </div>

        {/* Giant Editorial H1 with Per-Letter Scroll Opacity Reveal */}
        <h1 className="mt-20 font-display text-[clamp(3.2rem,8.5vw,8.2rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-paper sm:mt-28">
          {HEADLINE.split("").map((ch, idx) => (
            <span
              key={idx}
              ref={(el) => {
                charsRef.current[idx] = el;
              }}
              className="inline"
            >
              {ch}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
