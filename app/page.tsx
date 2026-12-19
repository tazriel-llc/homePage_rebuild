import ZajnoHud from "@/components/motion/zajno-hud";
import ZajnoHero from "@/components/sections/zajno/zajno-hero";
import ZajnoSplitShowcase from "@/components/sections/zajno/zajno-split-showcase";
import ZajnoComparison from "@/components/sections/zajno/zajno-comparison";
import ZajnoPillBanners from "@/components/sections/zajno/zajno-pill-banners";
import ZajnoDisciplineCarousel from "@/components/sections/zajno/zajno-discipline-carousel";
import ZajnoHorizontalTicker from "@/components/sections/zajno/zajno-horizontal-ticker";
import ZajnoScallopedCta from "@/components/sections/zajno/zajno-scalloped-cta";

/**
 * Tazriel Sovereign Flagship — Zajno Motion Architecture.
 *
 * Recreates motion.zajno.com's editorial grid, kinetic scroll choreography,
 * interactive SVG/carousel modules, and contrast-inverting HUD mapped to Tazriel's
 * ink (#020035), paper (#F4F1EC), and accent (#ED4C00) design system.
 */
export default function Home() {
  return (
    <main id="main">
      <ZajnoHud />
      <ZajnoHero />
      <ZajnoSplitShowcase />
      <ZajnoComparison />
      <ZajnoPillBanners />
      <ZajnoDisciplineCarousel />
      <ZajnoHorizontalTicker />
      <ZajnoScallopedCta />
    </main>
  );
}
