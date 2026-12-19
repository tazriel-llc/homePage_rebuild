"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const hubs = [
  {
    index: "01",
    city: "Springfield",
    country: "United States · CT (UTC-6)",
    role: "Global Headquarters",
    coords: "39.7817° N, 89.6501° W",
    summary:
      "Direct executive alignment, contract stewardship, and US operating hours oversight.",
    metrics: ["Executive Alignment", "SLA Stewardship", "US Operating Hours"],
  },
  {
    index: "02",
    city: "Addis Ababa",
    country: "Ethiopia · EAT (UTC+3)",
    role: "Primary Production Bench",
    coords: "9.0320° N, 38.7482° E",
    summary:
      "Deep technical bench operating dedicated specialist teams inside your repositories and daily standups.",
    metrics: ["Software & Mendix", "AI & RLHF Data", "Tier-3 Engineering"],
  },
  {
    index: "03",
    city: "Skopje",
    country: "North Macedonia · CET (UTC+1)",
    role: "European Delivery Hub",
    coords: "41.9973° N, 21.4280° E",
    summary:
      "Nearshore European operations providing direct EMEA working hours overlap and multilingual coverage.",
    metrics: ["EMEA Overlap", "Cvent Event Ops", "M365 & Cloud Ops"],
  },
];

/**
 * ZajnoSplitShowcase — Recreates motion.zajno.com's SVG line-art + split-screen
 * (#F4F1EC left / #020035 right) architectural showcase for Tazriel's 3 global hubs.
 */
export default function ZajnoSplitShowcase() {
  const root = useRef<HTMLElement>(null);
  const svgOrbitRef = useRef<SVGCircleElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !root.current) return;
      if (svgOrbitRef.current) {
        gsap.to(svgOrbitRef.current, {
          rotation: 360,
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      id="hubs"
      data-field="ink"
      className="relative overflow-hidden border-b border-line bg-ink text-paper"
    >
      {/* Part A: Zajno-style 1px SVG Topology Illustration + "velocity" pill */}
      <div className="mx-auto max-w-frame px-gutter py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              02 // Follow-the-sun topology
            </span>
            <h2 className="mt-5 font-display text-display-l font-normal leading-[0.98] text-paper">
              Two continents.{" "}
              <span className="italic text-accent">One unbroken rhythm.</span>
            </h2>
            <p className="mt-6 max-w-md text-body-l text-muted">
              Structured presence across US Central, East Africa, and Central
              European time zones so active engineering work hands off cleanly
              without dropped threads.
            </p>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-6">
            <svg
              viewBox="0 0 420 260"
              className="w-full max-w-md"
              fill="none"
              aria-hidden
            >
              {/* Outer orbital hairline */}
              <ellipse
                cx="210"
                cy="130"
                rx="185"
                ry="88"
                stroke="rgba(244,241,236,0.22)"
                strokeWidth="1"
              />
              {/* Rotating dashed inner ring */}
              <circle
                ref={svgOrbitRef}
                cx="210"
                cy="130"
                r="108"
                stroke="rgba(244,241,236,0.35)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {/* 3 Hub nodes */}
              <circle cx="52" cy="130" r="5" fill="#ED4C00" />
              <circle cx="210" cy="42" r="5" fill="#F4F1EC" />
              <circle cx="368" cy="130" r="5" fill="#F4F1EC" />
              {/* Center "velocity" pill */}
              <rect
                x="148"
                y="108"
                width="124"
                height="44"
                rx="22"
                fill="#020035"
                stroke="#F4F1EC"
                strokeWidth="1"
              />
              <text
                x="210"
                y="134"
                textAnchor="middle"
                fill="#F4F1EC"
                fontSize="12"
                fontFamily="monospace"
                letterSpacing="2"
              >
                VELOCITY
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Part B: Zajno Split-Screen Showcase (#F4F1EC paper left / #020035 ink right) */}
      <div className="grid border-t border-line lg:grid-cols-12">
        {/* Left Sticky Paper Column */}
        <div
          data-field="paper"
          className="border-b border-line-paper bg-paper px-gutter py-16 text-ink lg:col-span-5 lg:border-b-0 lg:border-r lg:py-24"
        >
          <div className="lg:sticky lg:top-32">
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              Operating Posture
            </span>
            <h3 className="mt-4 font-display text-display-m font-normal leading-tight text-ink">
              Not outsourced bodies. Dedicated infrastructure.
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted-paper">
              Every specialist is interviewed by your leadership, provisioned on
              zero-trust credentials, and embedded directly inside your sprint
              rituals.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line-paper pt-8">
              <div>
                <p className="font-display text-3xl text-ink">100%</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-paper">
                  Client Interviewed
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-ink">24h</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-paper">
                  Follow-The-Sun
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Ink Column: 3 Hub Architectural Frames */}
        <div className="divide-y divide-line bg-ink px-gutter py-8 lg:col-span-7 lg:py-12">
          {hubs.map((hub) => (
            <div key={hub.index} className="py-10 first:pt-6 last:pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-micro text-muted">
                <span className="text-accent">
                  {hub.index} // {hub.role.toUpperCase()}
                </span>
                <span>{hub.coords}</span>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
                <h4 className="font-display text-4xl font-normal text-paper sm:text-5xl">
                  {hub.city}
                </h4>
                <span className="font-mono text-xs text-muted">
                  {hub.country}
                </span>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {hub.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {hub.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-line px-3.5 py-1 font-mono text-[11px] text-paper/85"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
