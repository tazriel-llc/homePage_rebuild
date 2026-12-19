"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type SectionMeta = {
  id: string;
  label: string;
};

const defaultSections: SectionMeta[] = [
  { id: "hero", label: "01 // thesis" },
  { id: "hubs", label: "02 // global hubs" },
  { id: "sovereign", label: "03 // sovereign" },
  { id: "architecture", label: "04 // architecture" },
  { id: "disciplines", label: "05 // disciplines" },
  { id: "directory", label: "06 // seven pillars" },
  { id: "engage", label: "07 // engage" },
];

/**
 * ZajnoHud — Floating Zajno-style cursor-tracking eyes + dynamic section breadcrumb pill.
 * Automatically inverts contrast against [data-field="paper"] vs dark ink sections.
 */
export default function ZajnoHud({
  sections = defaultSections,
}: {
  sections?: SectionMeta[];
}) {
  const hudRef = useRef<HTMLDivElement>(null);
  const leftPupilRef = useRef<HTMLSpanElement>(null);
  const rightPupilRef = useRef<HTMLSpanElement>(null);
  const [activeLabel, setActiveLabel] = useState(sections[0]?.label ?? "01 // thesis");
  const [onPaper, setOnPaper] = useState(false);
  const reduced = useReducedMotion();

  // Cursor-tracking eyes (data-eyes)
  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      const hud = hudRef.current;
      if (!hud) return;
      const rect = hud.getBoundingClientRect();
      const cx = rect.left + 26;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(3.5, Math.hypot(dx, dy) / 60);
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;

      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate(${px}px, ${py}px)`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate(${px}px, ${py}px)`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced]);

  // Dynamic section breadcrumb + paper/ink contrast detection
  useGSAP(() => {
    const triggers: ScrollTrigger[] = [];

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveLabel(sec.label),
          onEnterBack: () => setActiveLabel(sec.label),
        }),
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-field='paper']").forEach((sec) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: sec,
          start: "top 92%",
          end: "bottom 92%",
          onToggle: (self) => setOnPaper(self.isActive),
        }),
      );
    });

    ScrollTrigger.refresh();
    return () => triggers.forEach((t) => t.kill());
  }, [sections]);

  return (
    <div
      ref={hudRef}
      aria-hidden
      className={`pointer-events-none fixed bottom-6 left-gutter z-40 hidden items-center gap-3 rounded-full border px-3.5 py-2 backdrop-blur-md transition-colors duration-300 sm:inline-flex ${
        onPaper
          ? "border-line-paper bg-paper/90 text-ink"
          : "border-line bg-ink/85 text-paper"
      }`}
    >
      {/* Twin cursor-tracking eyes */}
      <div className="flex items-center gap-1" data-eyes>
        <span
          className={`relative flex size-4 items-center justify-center rounded-full border ${
            onPaper ? "border-ink/60" : "border-paper/50"
          }`}
        >
          <span
            ref={leftPupilRef}
            className={`size-1.5 rounded-full transition-transform duration-75 ${
              onPaper ? "bg-ink" : "bg-paper"
            }`}
          />
        </span>
        <span
          className={`relative flex size-4 items-center justify-center rounded-full border ${
            onPaper ? "border-ink/60" : "border-paper/50"
          }`}
        >
          <span
            ref={rightPupilRef}
            className={`size-1.5 rounded-full transition-transform duration-75 ${
              onPaper ? "bg-ink" : "bg-paper"
            }`}
          />
        </span>
      </div>

      <span className="h-3 w-px bg-current opacity-20" />

      {/* Dynamic Section Breadcrumb Pill */}
      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em]">
        {activeLabel}
      </span>
      <span className="size-1.5 rounded-full bg-accent" />
    </div>
  );
}
