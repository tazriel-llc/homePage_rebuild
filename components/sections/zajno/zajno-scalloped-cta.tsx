import Link from "next/link";

/**
 * ZajnoScallopedCta — Recreates motion.zajno.com's scalloped cloud SVG hairline
 * transitioning into the dark ink footer CTA ("LET'S BUILD YOUR BENCH").
 */
export default function ZajnoScallopedCta() {
  return (
    <section
      id="engage"
      data-field="ink"
      className="relative overflow-hidden bg-ink text-paper"
    >
      {/* Full-width organic scalloped hairline border transitioning from paper */}
      <div aria-hidden className="w-full overflow-hidden bg-paper leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-16"
        >
          <path
            d="M0,72 C80,10 160,10 240,56 C320,10 400,10 480,56 C560,10 640,10 720,56 C800,10 880,10 960,56 C1040,10 1120,10 1200,56 C1280,10 1360,10 1440,72 L1440,72 L0,72 Z"
            fill="#020035"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-frame px-gutter py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              07 // Sovereign Engagement
            </span>
            <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(3rem,7.5vw,6.8rem)] font-normal uppercase leading-[0.9] tracking-[-0.03em] text-paper">
              LET&apos;S BUILD YOUR BENCH
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
              Interview vetted engineers, AI specialists, and platform operators
              ready to embed directly into your sprints.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full border border-paper/30 bg-paper px-8 py-4 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white"
            >
              <span>Let&apos;s talk</span>
              <span
                aria-hidden
                className="text-accent transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
