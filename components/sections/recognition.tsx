import Link from "next/link";
import RevealBlock from "@/components/motion/reveal-block";
import RevealText from "@/components/motion/reveal-text";
import { platforms } from "@/content/site";

function PlatformLogo({ name }: { name: string }) {
  switch (name) {
    case "Cvent":
      return (
        <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-paper/85" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="6" width="20" height="18" rx="3" />
          <line x1="4" y1="12" x2="24" y2="12" />
          <circle cx="14" cy="18" r="2.2" fill="#ed4c00" stroke="none" />
        </svg>
      );
    case "HubSpot Service Hub":
      return (
        <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-paper/85" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="14" cy="14" r="4.5" />
          <line x1="14" y1="4" x2="14" y2="9.5" />
          <line x1="22" y1="19" x2="17.8" y2="16.5" />
          <line x1="6" y1="19" x2="10.2" y2="16.5" />
          <circle cx="14" cy="4" r="1.8" fill="#ed4c00" stroke="none" />
          <circle cx="22.5" cy="19.5" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="5.5" cy="19.5" r="1.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Mendix":
      return (
        <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-paper/85" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 20V9l5 6 4-6v11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 14h6M20 11v6" stroke="#ed4c00" strokeLinecap="round" />
        </svg>
      );
    case "Power Platform":
      return (
        <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-paper/85" fill="none" stroke="currentColor" strokeWidth="1.6">
          <polygon points="15,4 7,15 14,15 12,24 21,12 14,12" strokeLinejoin="round" />
        </svg>
      );
    case "Microsoft 365":
      return (
        <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-paper/85" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="4" width="9" height="9" rx="1.5" />
          <rect x="15" y="4" width="9" height="9" rx="1.5" stroke="#ed4c00" />
          <rect x="4" y="15" width="9" height="9" rx="1.5" />
          <rect x="15" y="15" width="9" height="9" rx="1.5" />
        </svg>
      );
    case "Cisco Meraki":
    default:
      return (
        <svg aria-hidden viewBox="0 0 28 28" className="size-6 text-paper/85" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <line x1="6" y1="13" x2="6" y2="17" />
          <line x1="10" y1="9" x2="10" y2="19" />
          <line x1="14" y1="6" x2="14" y2="22" stroke="#ed4c00" />
          <line x1="18" y1="9" x2="18" y2="19" />
          <line x1="22" y1="13" x2="22" y2="17" />
        </svg>
      );
  }
}

/**
 * Proof & Accreditation section. §7.1
 *
 * InterGest / Spectup style: Third-party accreditation + platform mastery grid.
 */
export default function Recognition() {
  return (
    <section className="border-t border-line bg-ink px-gutter py-section text-paper">
      <div className="mx-auto max-w-frame">
        <div className="flex flex-col justify-between gap-6 pb-16 lg:flex-row lg:items-end">
          <div>
            <RevealBlock>
              <div className="flex items-center gap-3">
                <span className="text-micro font-medium uppercase tracking-[0.2em] text-accent">
                  Standing & Verification
                </span>
                <span className="size-1 rounded-full bg-accent" />
                <span className="text-micro font-medium uppercase tracking-widest text-muted">
                  Third-Party Vetted
                </span>
              </div>
            </RevealBlock>

            <RevealText as="h2" className="mt-4 max-w-[20ch] text-display-l">
              Listed among vetted outsourcing partners on DesignRush.
            </RevealText>
          </div>

          <RevealBlock delay={0.2} className="max-w-md">
            <p className="text-body-l text-muted">
              Peer-evaluated technical capability, operational stability, and
              account governance. No synthetic reviews or unearned badges.
            </p>
          </RevealBlock>
        </div>

        {/* Platform Mastery Grid */}
        <RevealBlock
          stagger
          className="grid border border-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {platforms.map((platform, i) => (
            <div
              key={platform.name}
              className={`group relative p-8 transition-colors duration-300 hover:bg-ink-raised ${
                i < platforms.length - 1 ? "border-b border-line sm:border-b-0" : ""
              } ${i % 2 !== 1 ? "sm:border-r sm:border-line" : ""} ${
                i % 3 !== 2 ? "lg:border-r lg:border-line" : ""
              }`}
            >
              <div className="flex items-center justify-between border-b border-line/60 pb-4">
                <span className="font-mono text-micro text-accent">
                  0{i + 1} // PLATFORM
                </span>
                <PlatformLogo name={platform.name} />
              </div>

              <h3 className="mt-6 text-display-m font-normal text-paper">
                {platform.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{platform.role}</p>
              <p className="mt-4 text-xs leading-relaxed text-muted/80">
                {platform.note}
              </p>
            </div>
          ))}
        </RevealBlock>

        <RevealBlock delay={0.3} className="mt-12 flex items-center justify-between">
          <Link
            href="/about"
            className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-300 hover:text-paper"
          >
            <span>Learn about the firm and delivery hubs</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <span className="hidden font-mono text-micro text-muted/60 sm:inline-block">
            STRICT CONFIDENTIALITY & IP GOVERNANCE
          </span>
        </RevealBlock>
      </div>
    </section>
  );
}
