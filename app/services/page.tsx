import type { Metadata } from "next";
import Link from "next/link";
import ZajnoHud from "@/components/motion/zajno-hud";
import ZajnoDisciplineCarousel from "@/components/sections/zajno/zajno-discipline-carousel";
import ZajnoScallopedCta from "@/components/sections/zajno/zajno-scalloped-cta";
import { liveServices } from "@/content/site";

export const metadata: Metadata = {
  title: "Services — Seven Disciplines | Tazriel",
  description:
    "Explore Tazriel's seven embedded engineering, AI data, cloud governance, Cvent, and technical support disciplines.",
};

const serviceHudSections = [
  { id: "services-hero", label: "01 // overview" },
  { id: "disciplines", label: "02 // interactive specs" },
  { id: "filmstrip", label: "03 // all practices" },
  { id: "engage", label: "04 // engage" },
];

/**
 * Dedicated Services Overview Page — Zajno Motion Edition.
 * Features a 1px hairline hero, the interactive Bezier/telemetry carousel,
 * a classic-filmstrip-inspired 7-discipline index, and the scalloped CTA.
 */
export default function ServicesPage() {
  return (
    <main id="main">
      <ZajnoHud sections={serviceHudSections} />

      {/* 1. Hairline Hero */}
      <section
        id="services-hero"
        data-field="ink"
        className="relative overflow-hidden border-b border-line bg-ink px-gutter pb-24 pt-40 text-paper sm:pt-48"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 size-[50vw] rounded-full opacity-20 blur-[140px]"
          style={{
            background: "radial-gradient(circle, var(--color-depth) 0%, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-frame">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10 font-mono text-micro uppercase tracking-[0.2em] text-muted">
            <span className="flex items-center gap-2 text-paper">
              <span className="size-1.5 rounded-full bg-accent" />
              <span>01 // Seven Embedded Disciplines</span>
            </span>
            <span>US · Ethiopia · North Macedonia</span>
          </div>

          <div className="h-px w-full bg-line" />

          <h1 className="mt-16 max-w-[14ch] font-display text-[clamp(3.2rem,8vw,7.5rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-paper">
            DEDICATED TEAMS.{" "}
            <span className="italic text-accent">MEASURED OUTPUT.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-body-l text-muted">
            Every Tazriel practice is staffed by interviewed specialists who
            operate inside your repositories, queues, and daily standups—never
            behind a call-center wall.
          </p>
        </div>
      </section>

      {/* 2. Interactive Bezier & SLA Carousel */}
      <ZajnoDisciplineCarousel />

      {/* 3. Classic Filmstrip-Inspired 7-Discipline Matrix */}
      <section
        id="filmstrip"
        data-field="ink"
        className="relative overflow-hidden border-b border-line bg-ink px-gutter py-24 text-paper sm:py-32"
      >
        <div className="mx-auto max-w-frame">
          <div className="flex flex-col justify-between gap-6 border-b border-line pb-12 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
                03 // Practice Index
              </span>
              <h2 className="mt-4 font-display text-display-l font-normal text-paper">
                Select a discipline to inspect its runbook.
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted">
              Each practice page details exact tooling, SLA targets, onboarding
              cadence, and governance controls.
            </p>
          </div>

          {/* Filmstrip-bordered Grid */}
          <div className="mt-14 flex gap-4 sm:gap-6">
            {/* Left Sprocket Holes */}
            <div
              aria-hidden
              className="hidden w-5 shrink-0 flex-col justify-between py-2 sm:flex"
            >
              {Array.from({ length: 12 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-5 w-full rounded-[4px] border border-paper/20 bg-ink-raised"
                />
              ))}
            </div>

            {/* 7 Discipline Cards */}
            <div className="grid flex-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {liveServices.map((svc, idx) => (
                <Link
                  key={svc.slug}
                  href={`/${svc.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-line bg-ink-raised p-8 transition-all duration-300 hover:border-paper/50"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-micro text-muted">
                      <span className="text-accent">0{idx + 1} //</span>
                      <span className="uppercase tracking-wider">
                        {svc.discipline}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-3xl font-normal text-paper">
                      {svc.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {svc.summary}
                    </p>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-line pt-5 font-mono text-xs uppercase tracking-wider text-paper">
                    <span>Open Runbook</span>
                    <span
                      aria-hidden
                      className="text-accent transition-transform duration-300 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Right Sprocket Holes */}
            <div
              aria-hidden
              className="hidden w-5 shrink-0 flex-col justify-between py-2 sm:flex"
            >
              {Array.from({ length: 12 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-5 w-full rounded-[4px] border border-paper/20 bg-ink-raised"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Scalloped Footer CTA */}
      <ZajnoScallopedCta />
    </main>
  );
}
