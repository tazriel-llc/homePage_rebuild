"use client";

import { useState } from "react";
import Link from "next/link";
import { liveServices } from "@/content/site";

const disciplineSpecs: Record<
  string,
  {
    curvePath: string;
    metricLabel: string;
    metricValue: string;
    cadence: string;
  }
> = {
  "software-development": {
    curvePath: "M 20 140 C 70 140, 80 30, 160 30",
    metricLabel: "SPRINT INTEGRATION",
    metricValue: "Direct PRs & CI/CD",
    cadence: "Mendix Rapid & Advanced + Full-Stack",
  },
  "data-annotation-and-ai-training": {
    curvePath: "M 20 140 C 50 40, 120 40, 160 30",
    metricLabel: "AGREEMENT THRESHOLD",
    metricValue: "≥ 99.2% Verified",
    cadence: "Multi-Pass QA & RLHF Evaluation",
  },
  "microsoft-365-administration": {
    curvePath: "M 20 140 C 90 135, 110 25, 160 30",
    metricLabel: "SECURITY POSTURE",
    metricValue: "Zero Endpoint Drift",
    cadence: "Entra ID & Power Platform Ops",
  },
  "meetings-and-events": {
    curvePath: "M 20 140 C 40 95, 120 85, 160 30",
    metricLabel: "PLATFORM BENCH",
    metricValue: "Cvent Certified",
    cadence: "Multi-Track Logic & On-Site Delivery",
  },
  "it-helpdesk": {
    curvePath: "M 20 140 L 70 85 L 110 85 L 160 30",
    metricLabel: "QUEUE STAFFING",
    metricValue: "Engineers, Not Scripts",
    cadence: "Tiered Resolution & Escalation",
  },
  "saas-product-support": {
    curvePath: "M 20 140 C 80 120, 95 45, 160 30",
    metricLabel: "RESOLUTION MODEL",
    metricValue: "Zero Deflection",
    cadence: "Root-Cause Telemetry & Triage",
  },
  "marketing-and-digital-services": {
    curvePath: "M 20 140 C 60 110, 110 60, 160 30",
    metricLabel: "PIPELINE RIGOR",
    metricValue: "Measured Attribution",
    cadence: "Demand Gen & Campaign Ops",
  },
};

const comparisonCols = [
  {
    tier: "01 // Legacy Model",
    title: "Conventional Vendor",
    points: [
      "Rotational pools assigned without client vetting",
      "Scripted ticket deflection and slow handoffs",
      "Shared credentials across competing accounts",
    ],
    accent: false,
  },
  {
    tier: "02 // Fragmented",
    title: "Freelance / Agency",
    points: [
      "Single-timezone bottlenecks and high turnover",
      "Disconnected from your daily standups & repos",
      "Inconsistent documentation and SLA tracking",
    ],
    accent: false,
  },
  {
    tier: "03 // Sovereign Standard",
    title: "Tazriel Bench",
    points: [
      "100% client-interviewed senior specialists",
      "Embedded directly in Slack, Jira, and GitHub",
      "Dual-continent US & EMEA continuity",
    ],
    accent: true,
  },
];

/**
 * ZajnoDisciplineCarousel — Recreates motion.zajno.com's Lesson 1 Interactive
 * Bezier Carousel + 3-Column Dark Comparison Grid, adapted for Tazriel's 7 disciplines.
 */
export default function ZajnoDisciplineCarousel() {
  const [index, setIndex] = useState(0);
  const active = liveServices[index] ?? liveServices[0];
  const spec = disciplineSpecs[active.slug] ?? disciplineSpecs["software-development"];

  const prev = () => setIndex((i) => (i - 1 + liveServices.length) % liveServices.length);
  const next = () => setIndex((i) => (i + 1) % liveServices.length);

  return (
    <section
      id="disciplines"
      data-field="paper"
      className="relative overflow-hidden border-b border-line-paper bg-paper-sunk px-gutter py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-frame">
        {/* Top Split Header */}
        <div className="grid gap-8 border-b border-line-paper pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              05 // Interactive Discipline Matrix
            </span>
            <h2 className="mt-4 font-display text-display-l font-normal uppercase leading-[0.95] text-ink">
              Precision Curves &amp; Delivery Specs
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-paper lg:col-span-5">
            Cycle through Tazriel&apos;s seven live disciplines to inspect how
            each practice integrates into your engineering velocity, SLA
            governance, and operational rhythm.
          </p>
        </div>

        {/* Interactive Carousel Card */}
        <div className="mt-14 grid items-center gap-12 rounded-3xl border border-line-paper bg-paper p-8 sm:p-12 lg:grid-cols-12">
          {/* Left: Circular Animated SVG Curve Scheme */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative flex size-60 items-center justify-center rounded-full border border-ink/25 bg-paper-sunk sm:size-72">
              <svg
                key={active.slug}
                viewBox="0 0 180 170"
                className="size-44 sm:size-52"
                fill="none"
                aria-hidden
              >
                {/* Grid hairlines */}
                <line x1="20" y1="140" x2="160" y2="140" stroke="rgba(2,0,53,0.15)" strokeWidth="1" />
                <line x1="20" y1="30" x2="20" y2="140" stroke="rgba(2,0,53,0.15)" strokeWidth="1" />
                {/* Active discipline curve */}
                <path
                  d={spec.curvePath}
                  stroke="#020035"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Animated telemetry dot traveling along the curve */}
                <circle r="5" fill="#ED4C00">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={spec.curvePath} />
                </circle>
              </svg>

              <span className="absolute bottom-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-paper">
                0{index + 1} / 0{liveServices.length}
              </span>
            </div>

            {/* Carousel Controls */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous discipline"
                className="rounded-full border border-ink/30 px-5 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next discipline"
                className="rounded-full border border-ink/30 px-5 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Right: Live-Updating Discipline Details */}
          <div className="lg:col-span-7" aria-live="polite">
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              {active.discipline}
            </span>
            <h3 className="mt-3 font-display text-4xl font-normal text-ink sm:text-5xl">
              {active.name}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-paper">
              {active.summary}
            </p>

            <div className="mt-8 grid gap-6 border-y border-line-paper py-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-paper">
                  {spec.metricLabel}
                </p>
                <p className="mt-1 font-display text-2xl text-ink">
                  {spec.metricValue}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-paper">
                  DELIVERY CADENCE
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {spec.cadence}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/${active.slug}`}
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink-raised"
              >
                <span>Inspect {active.discipline}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/services"
                className="font-mono text-xs uppercase tracking-wider text-ink underline-offset-4 hover:underline"
              >
                View all 7 disciplines
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Dark Comparison Grid (modeled on Zajno's "LET'S LOOK AT AN EXAMPLE") */}
        <div className="mt-14 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              Operational Delta
            </span>
            <span className="font-mono text-micro uppercase tracking-wider text-muted">
              Side-by-Side Comparison
            </span>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {comparisonCols.map((col) => (
              <div
                key={col.title}
                className={`rounded-2xl border p-6 ${
                  col.accent
                    ? "border-accent/60 bg-ink-raised"
                    : "border-line bg-ink"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {col.tier}
                </span>
                <h4 className="mt-2 font-display text-2xl font-normal text-paper">
                  {col.title}
                </h4>
                <ul className="mt-5 space-y-3 text-xs leading-relaxed text-muted">
                  {col.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                          col.accent ? "bg-accent" : "bg-paper/30"
                        }`}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
