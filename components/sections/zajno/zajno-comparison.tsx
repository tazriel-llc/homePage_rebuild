"use client";

import { useState } from "react";

type Mode = "conventional" | "sovereign";

const comparisonCircles = [
  {
    id: "vetting",
    label: "Practitioner Selection",
    conventional: "Opaque rotational pools assigned without client interviews.",
    sovereign: "100% client-interviewed senior specialists before onboarding.",
  },
  {
    id: "resolution",
    label: "Incident Philosophy",
    conventional: "Scripted deflection designed to close tickets, not fix bugs.",
    sovereign: "Root-cause engineers writing reproducible fixes and direct PRs.",
  },
  {
    id: "security",
    label: "Data & Governance",
    conventional: "Shared credentials across competing clients with leakage risk.",
    sovereign: "Strict tenant isolation, Entra ID governance & dedicated posture.",
  },
];

/**
 * ZajnoComparison — Recreates motion.zajno.com's `section-interactive` (#F4F1EC paper):
 * Giant display title + 3 large 1px-outlined interactive circles comparing Conventional BPO
 * vs. Tazriel Sovereign Bench.
 */
export default function ZajnoComparison() {
  const [mode, setMode] = useState<Mode>("sovereign");

  return (
    <section
      id="sovereign"
      data-field="paper"
      className="relative overflow-hidden border-b border-line-paper bg-paper px-gutter py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-frame">
        {/* Header + Interactive Mode Switch */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              03 // Interactive Audit
            </span>
            <h2 className="mt-4 font-display text-[clamp(3.2rem,8vw,7rem)] font-normal uppercase leading-[0.88] tracking-[-0.03em] text-ink">
              SOVEREIGN
            </h2>
          </div>

          {/* Interactive Toggle Pills */}
          <div
            role="tablist"
            aria-label="Operating model comparison"
            className="inline-flex rounded-full border border-line-paper bg-paper-sunk p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "sovereign"}
              onClick={() => setMode("sovereign")}
              className={`rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors duration-300 ${
                mode === "sovereign"
                  ? "bg-ink text-paper"
                  : "text-muted-paper hover:text-ink"
              }`}
            >
              Tazriel Bench
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "conventional"}
              onClick={() => setMode("conventional")}
              className={`rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors duration-300 ${
                mode === "conventional"
                  ? "bg-ink text-paper"
                  : "text-muted-paper hover:text-ink"
              }`}
            >
              Conventional BPO
            </button>
          </div>
        </div>

        {/* 3 Large 1px-Outlined Interactive Circles */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {comparisonCircles.map((item, idx) => {
            const isSovereign = mode === "sovereign";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setMode(isSovereign ? "conventional" : "sovereign")
                }
                className="group relative flex aspect-square flex-col items-center justify-center rounded-full border border-ink/25 p-8 text-center transition-all duration-500 hover:border-ink sm:p-10"
              >
                {/* Inner animated indicator circle */}
                <span
                  aria-hidden
                  className={`mb-5 flex size-10 items-center justify-center rounded-full font-mono text-xs transition-all duration-500 ${
                    isSovereign
                      ? "scale-100 bg-ink text-paper"
                      : "scale-90 border border-ink/40 bg-transparent text-ink"
                  }`}
                >
                  0{idx + 1}
                </span>

                <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
                  {item.label}
                </h3>

                <p className="mt-3 max-w-[26ch] text-xs leading-relaxed text-muted-paper sm:text-sm">
                  {isSovereign ? item.sovereign : item.conventional}
                </p>

                <span
                  className={`mt-5 font-mono text-[10px] uppercase tracking-[0.2em] ${
                    isSovereign ? "text-accent" : "text-muted-paper"
                  }`}
                >
                  {isSovereign ? "● Sovereign Standard" : "○ Legacy Model"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
