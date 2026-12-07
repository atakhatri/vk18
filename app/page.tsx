"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { TIMELINE_ENTRIES } from "../data/kohli_chronicle";
import { SplashCurtain } from "../components/editorial/SplashCurtain";
import { HeroAndMarquee } from "../components/editorial/HeroAndMarquee";
import { SplitOdometerChapter } from "../components/editorial/SplitOdometerChapter";
import {
  HistoryEraCurtain,
  HobartSplitInterlude,
  MelbournePosterInterlude,
  WorldWideChaseInterlude,
  IccRecognitionInterlude,
  RecordLedgerInterlude,
} from "../components/editorial/MonumentalInterludes";
import { IplAndVaultSection } from "../components/editorial/IplAndVaultSection";
import { EditorialFooter } from "../components/editorial/EditorialFooter";

const FOUNDATIONS_ENTRIES = TIMELINE_ENTRIES.filter(
  (e) => e.eraId === "foundations",
);
const DOMINANCE_ENTRIES = TIMELINE_ENTRIES.filter(
  (e) => e.eraId === "dominance",
);
const IMMORTALITY_ENTRIES = TIMELINE_ENTRIES.filter(
  (e) => e.eraId === "immortality",
);

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="min-h-screen bg-[#ECE8DC] text-[#000000]">
      {/* Interactive Cobalt Splash Curtain (0% -> 100% -> —— ENTER ——) */}
      <SplashCurtain />

      {/* Hairline Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#EFEE32] origin-left z-[60]"
      />

      {/* BAND 1 & 2: Pure Cobalt Poster Hero + Crimson Horizontal Marquee & Rising Portrait */}
      <HeroAndMarquee />

      {/* BAND 3: THE HISTORY — 3-Era Interactive Curtain (Foundations / Dominance / Immortality) */}
      <HistoryEraCurtain />

      {/* CHAPTER 1: Split-Axis Mechanical Odometer (1. Foundation: 2008–2012) */}
      <SplitOdometerChapter
        id="foundations"
        eraLabel="1. Foundation"
        entries={FOUNDATIONS_ENTRIES}
      />

      {/* INTERLUDE A: Stacked Split Typography (HO / BA / RT + 20 / 12) */}
      <HobartSplitInterlude />

      {/* CHAPTER 2: Split-Axis Mechanical Odometer (2. Dominance: 2014–2018) */}
      <SplitOdometerChapter
        id="dominance"
        eraLabel="2. Dominance"
        entries={DOMINANCE_ENTRIES}
      />

      {/* INTERLUDE B: Colossal WORLD + Tracked CHASEMASTER & Peak #1 ICC Rankings */}
      <WorldWideChaseInterlude />

      {/* INTERLUDE C: Torn-Edge Royal Blue Recognition Spread (10x ICC Award Winner / by ICC) */}
      <IccRecognitionInterlude />

      {/* CHAPTER 3: Split-Axis Mechanical Odometer (3. Immortality: 2022–2026) */}
      <SplitOdometerChapter
        id="immortality"
        eraLabel="3. Immortality"
        entries={IMMORTALITY_ENTRIES}
      />

      {/* INTERLUDE D: Colossal Centered Stacked Quote + Parallax Red-Framed MCG Photo */}
      <MelbournePosterInterlude />

      {/* INTERLUDE E: Torn-Edge Royal Blue Record Explosion + Complete Dec 2026 Format Ledger */}
      <RecordLedgerInterlude />

      {/* INTERLUDE F & G: Crimson Back-to-Back IPL Dynasty + Cream Top Knocks & Trophy Vault */}
      <IplAndVaultSection />

      {/* CLOSING SPREAD: THE / NEXT / ERA + Atmospheric Stadium Dusk Footer */}
      <EditorialFooter />
    </main>
  );
}
