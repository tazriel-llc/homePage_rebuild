"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const stats = [
  {
    value: "~140M",
    label: "people",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="14" cy="9" r="3.5" />
        <path d="M7 22c0-3.5 3.1-6 7-6s7 2.5 7 6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "~20",
    label: "median age",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="14" cy="14" r="9" />
        <path d="M14 9v5l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: "UTC+3",
    label: "no daylight saving",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="14" cy="14" r="9" />
        <ellipse cx="14" cy="14" rx="4" ry="9" />
        <line x1="5" y1="14" x2="23" y2="14" />
      </svg>
    ),
  },
  {
    value: "5M+",
    label: "enrolled in a national digital skills program",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="6" width="20" height="14" rx="2" />
        <path d="M10 13l2.5 2.5L18 10" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="10" y1="23" x2="18" y2="23" strokeLinecap="round" />
      </svg>
    ),
  },
];

const timezoneRows = [
  { location: "U.S. Eastern", summer: "2 a.m. to 10 a.m.", winter: "1 a.m. to 9 a.m." },
  { location: "U.S. Central", summer: "1 a.m. to 9 a.m.", winter: "12 a.m. to 8 a.m." },
  { location: "U.S. Pacific", summer: "11 p.m. to 7 a.m.", winter: "10 p.m. to 6 a.m." },
  { location: "United Kingdom", summer: "7 a.m. to 3 p.m.", winter: "6 a.m. to 2 p.m." },
];

const energySources = [
  {
    name: "Water",
    detail: "Anchored by the 5,150 MW GERD hydro grid.",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-7 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 4s-7 7.5-7 13a7 7 0 0 0 14 0c0-5.5-7-13-7-13Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Sun",
    detail: "5.2 kWh/m² daily solar average + 1,300 MW pipeline.",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-7 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="14" cy="14" r="4.5" />
        <path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.2 6.2l2.1 2.1M19.7 19.7l2.1 2.1M21.8 6.2l-2.1 2.1M8.3 19.7l-2.1 2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Wind",
    detail: "Seasonal balance when rainfall shifts hydropower output.",
    icon: (
      <svg aria-hidden viewBox="0 0 28 28" className="size-7 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M4 11h13a2.5 2.5 0 1 0-2.5-2.5" />
        <path d="M4 16h17a2.5 2.5 0 1 1-2.5 2.5" />
        <path d="M4 21h9" />
      </svg>
    ),
  },
];

/**
 * MadeInAddisExperience — Cinematic Scroll Storytelling for /why-addis-ababa:
 * - Scrubbed hero video zoom + Entoto silhouette parallax
 * - Staggered blur-to-crisp stat strip
 * - Scroll-scrubbed 24-hour UTC+3 overlap bars
 * - Staggered clean energy cards
 */
export default function MadeInAddisExperience() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !root.current) return;

      const q = gsap.utils.selector(root);

      // 1. Hero video parallax & zoom on scroll
      gsap.fromTo(
        q("[data-addis-video]"),
        { scale: 1.04 },
        {
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-addis-hero]"),
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      gsap.to(q("[data-addis-hills]"), {
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: q("[data-addis-hero]"),
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(q("[data-addis-hero-copy]"), {
        y: -36,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: q("[data-addis-hero]"),
          start: "top top",
          end: "bottom top",
          scrub: 0.9,
        },
      });

      // 2. Staggered stat strip reveal
      gsap.fromTo(
        q("[data-addis-stat]"),
        { y: 32, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q("[data-addis-stats]"),
            start: "top 82%",
            once: true,
          },
        },
      );

      // 3. Story columns reveal
      gsap.fromTo(
        q("[data-addis-story]"),
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q("[data-addis-stories]"),
            start: "top 80%",
            once: true,
          },
        },
      );

      // 4. Scroll-scrubbed 24-hour overlap bars
      gsap.fromTo(
        q("[data-tz-bar]"),
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          stagger: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-addis-tz]"),
            start: "top 75%",
            end: "center 45%",
            scrub: 0.9,
          },
        },
      );

      // 5. Energy cards staggered reveal
      gsap.fromTo(
        q("[data-energy-card]"),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q("[data-energy-grid]"),
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <main ref={root} id="main">
      {/* 1. Hero with Scrubbed Video Animation & Entoto Hills Parallax */}
      <section
        data-addis-hero
        className="relative flex min-h-[85svh] items-end overflow-hidden border-b border-line bg-ink px-gutter pb-20 pt-40 text-paper"
      >
        <video
          data-addis-video
          src="/media/made-in-addis.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 will-change-transform"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/40"
        />
        {/* Subtle Entoto Hills Silhouette */}
        <svg
          data-addis-hills
          aria-hidden
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-2 left-0 h-20 w-full text-ink opacity-90 will-change-transform"
        >
          <path
            d="M0,120 L0,82 Q240,38 480,68 T960,52 T1440,76 L1440,120 Z"
            fill="currentColor"
          />
        </svg>

        <div data-addis-hero-copy className="relative z-10 mx-auto w-full max-w-frame will-change-transform">
          <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
            Addis Ababa · Ethiopia · UTC+3
          </span>
          <h1 className="mt-4 text-display-xl font-normal">Made in Addis.</h1>
          <p className="measure mt-6 text-body-l text-paper/85">
            Tazriel&apos;s delivery team works from Addis Ababa, Ethiopia. You
            get a young, digitally trained workforce and a time zone that covers
            your nights.
          </p>
        </div>
      </section>

      {/* 2. Stat Strip (Paper) */}
      <section
        data-addis-stats
        data-field="paper"
        className="border-b border-line-paper bg-paper px-gutter py-16 text-ink"
      >
        <div className="mx-auto grid max-w-frame gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              data-addis-stat
              className="border border-line-paper bg-paper-sunk p-6"
            >
              <div className="mb-4">{s.icon}</div>
              <p className="font-display text-4xl text-accent">{s.value}</p>
              <p className="mt-2 text-sm text-muted-paper">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. A Young Country Going Digital & Betting on Tech (Paper) */}
      <section
        data-addis-stories
        data-field="paper"
        className="border-b border-line-paper bg-paper px-gutter py-section text-ink"
      >
        <div className="mx-auto grid max-w-frame gap-16 lg:grid-cols-2">
          <div data-addis-story>
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              01 // Workforce
            </span>
            <h2 className="mt-4 text-display-m font-normal">
              A young country going digital
            </h2>
            <p className="mt-5 text-body-l leading-relaxed text-muted-paper">
              Ethiopia&apos;s median age is about 20, and roughly 81 million
              people are of working age. The government made digital skills a
              national program: more than 5 million people have enrolled in
              coding and data courses through a partnership with the UAE, and the
              target is now 7 million. Enrolment does not equal job-ready, so we
              screen candidates, hire the strongest, and train them on your tools
              and standards.
            </p>
          </div>

          <div data-addis-story>
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              02 // National Strategy
            </span>
            <h2 className="mt-4 text-display-m font-normal">
              A country betting on tech
            </h2>
            <p className="mt-5 text-body-l leading-relaxed text-muted-paper">
              Ethiopia has made technology a pillar of its national plan. Digital
              Ethiopia 2030 sets goals for connectivity, cybersecurity, and
              digital skills, including 70% digital literacy and a digital economy
              worth 12% of GDP by 2030. Ethiopian Investment Holdings has
              committed $25.56 million to a BPO initiative that includes a
              planned 3,000-seat facility. Your team works in a market where
              government policy backs the work you outsource.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Your Night Is Our Workday — Time Zone Table + Scroll-Scrubbed 24h Overlap Bar (Ink) */}
      <section
        data-addis-tz
        data-field="ink"
        className="border-b border-line bg-ink px-gutter py-section text-paper"
      >
        <div className="mx-auto max-w-frame">
          <div className="max-w-2xl">
            <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
              03 // Time Zone Coverage
            </span>
            <h2 className="mt-4 text-display-l font-normal">
              Your night is our workday
            </h2>
            <p className="mt-5 text-body-l text-muted">
              Addis Ababa runs on UTC+3 all year. Our standard day shift covers
              your overnight and early-morning hours, and overnight shifts cover
              your afternoon and evening. A 3 a.m. Eastern ticket lands on a
              team at work.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="overflow-x-auto border border-line lg:col-span-7">
              <div className="border-b border-line bg-ink-raised px-6 py-4 font-mono text-xs uppercase tracking-wider text-accent">
                Our 9 a.m. to 5 p.m. in Addis equals:
              </div>
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line font-mono text-micro uppercase text-muted">
                  <tr>
                    <th className="px-6 py-4">Your location</th>
                    <th className="px-6 py-4">Summer</th>
                    <th className="px-6 py-4">Winter</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {timezoneRows.map((row) => (
                    <tr key={row.location} className="hover:bg-ink-raised/50">
                      <td className="px-6 py-4 font-medium text-paper">
                        {row.location}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-muted">
                        {row.summer}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-muted">
                        {row.winter}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-line px-6 py-3 font-mono text-xs text-muted">
                Canadian zones follow the U.S. rows.
              </p>
            </div>

            {/* Scroll-Scrubbed 24-Hour Overlap Bars */}
            <div className="border border-line bg-ink-raised p-8 lg:col-span-5">
              <p className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
                24-Hour Overlap Window (UTC)
              </p>
              <div className="mt-6 space-y-6">
                <div>
                  <div className="mb-2 flex justify-between font-mono text-xs">
                    <span>Addis Ababa (09:00–17:00 EAT)</span>
                    <span className="text-accent">06:00–14:00 UTC</span>
                  </div>
                  <div className="relative h-4 w-full bg-ink">
                    <div
                      data-tz-bar
                      className="absolute top-0 h-full bg-accent"
                      style={{ left: "25%", width: "33.3%" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between font-mono text-xs">
                    <span>United Kingdom (09:00–17:00 BST)</span>
                    <span className="text-paper/80">08:00–16:00 UTC</span>
                  </div>
                  <div className="relative h-4 w-full bg-ink">
                    <div
                      data-tz-bar
                      className="absolute top-0 h-full bg-paper/75"
                      style={{ left: "33.3%", width: "33.3%" }}
                    />
                    <div
                      data-tz-bar
                      className="absolute top-0 h-full bg-accent/70"
                      style={{ left: "33.3%", width: "25%" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between font-mono text-xs">
                    <span>U.S. Eastern (09:00–17:00 EDT)</span>
                    <span className="text-paper/80">13:00–21:00 UTC</span>
                  </div>
                  <div className="relative h-4 w-full bg-ink">
                    <div
                      data-tz-bar
                      className="absolute top-0 h-full bg-paper/75"
                      style={{ left: "54.1%", width: "33.3%" }}
                    />
                    <div
                      data-tz-bar
                      className="absolute top-0 h-full bg-accent/70"
                      style={{ left: "54.1%", width: "4.2%" }}
                    />
                  </div>
                </div>
              </div>
              <p className="mt-6 text-xs text-muted">
                Orange highlights direct real-time overlap with Addis Ababa&apos;s
                standard day shift; overnight shifts extend coverage across all
                U.S. hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. A Grid Built on Water, Sun, and Wind + Lower Costs + Security (Paper) */}
      <section
        data-energy-grid
        data-field="paper"
        className="border-b border-line-paper bg-paper px-gutter py-section text-ink"
      >
        <div className="mx-auto max-w-frame">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <span className="font-mono text-micro uppercase tracking-[0.2em] text-accent">
                04 // Clean Energy Infrastructure
              </span>
              <h2 className="mt-4 text-display-m font-normal">
                A grid built on water, sun, and wind
              </h2>
              <p className="mt-5 text-body-l leading-relaxed text-muted-paper">
                More than 95% of Ethiopia&apos;s installed generation capacity is
                renewable. The GERD dam anchors the grid at 5,150 MW, and the
                next growth comes from solar and wind. Ethiopia averages 5.2
                kWh/m² of sunlight a day. It signed an agreement with Masdar in
                2023 to develop 500 MW of solar and has tendered to develop 800 MW
                more. The national plan sets non-hydro sources at 15% or more of
                capacity by 2030, and wind adds seasonal balance when rainfall
                shifts hydropower output.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
              {energySources.map((src) => (
                <div
                  key={src.name}
                  data-energy-card
                  className="border border-line-paper bg-paper-sunk p-6"
                >
                  <div className="mb-4">{src.icon}</div>
                  <h3 className="font-display text-2xl font-normal">
                    {src.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-paper">
                    {src.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-12 border-t border-line-paper pt-16 sm:grid-cols-2">
            <div>
              <h3 className="text-display-m font-normal">
                Lower costs, same standard
              </h3>
              <p className="mt-4 text-body-l text-muted-paper">
                Salaries and office costs in Addis Ababa run below U.S. levels,
                and our rates reflect that. You pay for skilled work, not a
                downtown lease.
              </p>
            </div>
            <div>
              <h3 className="text-display-m font-normal">Security</h3>
              <p className="mt-4 text-body-l text-muted-paper">
                Data and security questions get full answers on our{" "}
                <Link
                  href="/faqs"
                  className="text-ink underline decoration-accent underline-offset-4 hover:text-accent"
                >
                  FAQ page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Close CTA (Ink) */}
      <section className="bg-ink px-gutter py-24 text-center text-paper">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-display-l font-normal">Ask us anything.</h2>
          <p className="mt-4 text-body-l text-muted">
            Send a short note about what you need. We reply within one business
            day.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-paper px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-white"
            >
              <span>Tell us what you need</span>
              <span
                aria-hidden
                className="text-accent transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
