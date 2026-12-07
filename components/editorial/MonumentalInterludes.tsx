"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  CAREER_ERAS,
  CAREER_LAST_UPDATED,
  CHASE_METRICS,
  PEAK_RANKINGS,
  type CareerEra,
  type FormatKey,
} from "../../data/kohli_chronicle";
import {
  formatIndianNumber,
  getLedgerMetricsForFormat,
} from "../../lib/kohliMetrics";
import { TornEdgeDivider } from "./TornEdgeDivider";

const FORMAT_TABS: { key: FormatKey; label: string }[] = [
  { key: "ALL", label: "All International" },
  { key: "ODI", label: "ODI (Active)" },
  { key: "TEST", label: "Test" },
  { key: "T20I", label: "T20I" },
  { key: "IPL", label: "IPL (RCB)" },
];

const CHASE_LETTERS = "CHASEMASTER".split("");

const ERA_SURFACE_BG: Record<CareerEra["id"], string> = {
  foundations: "#ECE8DC", // Warm archival parchment
  dominance: "#DFE7F3",   // Subtle cool cobalt-mist tint
  immortality: "#F3E4E0", // Subtle warm crimson-blush parchment
};

/**
 * 1. THE HISTORY — 3-Era Interactive Curtain (FOUNDATION / DOMINANCE / IMMORTALITY)
 */
export function HistoryEraCurtain() {
  const [hoveredEra, setHoveredEra] = useState<CareerEra>(CAREER_ERAS[0]);
  const sectionBg = ERA_SURFACE_BG[hoveredEra.id] ?? "#ECE8DC";

  return (
    <section
      id="history-intro"
      data-nav-theme="light"
      style={{ backgroundColor: sectionBg }}
      className="relative text-[#17376F] py-20 md:py-28 border-t border-[#000000]/15 transition-colors duration-500 ease-out"
    >
      <div className="max-w-[1540px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Massive Era Directory */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#17376F]/20 border-y border-[#17376F]/20">
              {CAREER_ERAS.map((era) => {
                const isActive = hoveredEra.id === era.id;
                return (
                  <li
                    key={era.id}
                    onMouseEnter={() => setHoveredEra(era)}
                    onPointerEnter={() => setHoveredEra(era)}
                  >
                    <a
                      href={`#${era.id}`}
                      onMouseEnter={() => setHoveredEra(era)}
                      onFocus={() => setHoveredEra(era)}
                      className={`group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5 md:py-6 transition-all duration-300 ${
                        isActive
                          ? "text-[#17376F] pl-2 sm:pl-4"
                          : "text-[#17376F]/40 hover:text-[#17376F]"
                      }`}
                    >
                      <span className="font-display font-black text-[clamp(3.6rem,8.5vw,8.2rem)] uppercase leading-[0.82] tracking-[-0.025em]">
                        {era.title}
                      </span>
                      <span
                        className={`font-editorial italic font-semibold text-xl md:text-2xl tabular-nums shrink-0 transition-colors ${
                          isActive ? "text-[#E4332A]" : "text-[#E4332A]/60"
                        }`}
                      >
                        {era.span}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Red-Framed Archival Plate — preloaded & crossfades instantaneously on title hover */}
          <div className="lg:col-span-4">
            <div className="vk-frame-red shadow-[0_24px_60px_rgba(23,55,111,0.14)]">
              <div className="relative aspect-[4/4.6] overflow-hidden bg-[#17376F] editorial-grain">
                {CAREER_ERAS.map((era) => {
                  const isShown = hoveredEra.id === era.id;
                  return (
                    <img
                      key={era.id}
                      src={era.portraitUrl}
                      alt={`${era.title} (${era.span})`}
                      referrerPolicy="no-referrer"
                      aria-hidden={!isShown}
                      className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out ${
                        isShown
                          ? "opacity-100 scale-100 z-[2]"
                          : "opacity-0 scale-105 z-[1] pointer-events-none"
                      }`}
                    />
                  );
                })}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#000000]/85 via-[#000000]/45 to-transparent p-4 text-[#ECE8DC]">
                  <p className="font-editorial italic text-xs text-[#EFEE32]">
                    Chapter {hoveredEra.roman} · {hoveredEra.span}
                  </p>
                  <p className="font-display font-black text-2xl uppercase leading-none mt-1">
                    {hoveredEra.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Manifesto Paragraph & THE HISTORY Stamp */}
        <div className="mt-14 pt-8 border-t border-[#17376F]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <p className="lg:col-span-8 text-[22px] sm:text-[26px] md:text-[30px] font-medium leading-[1.22] tracking-[-0.025em] text-[#000000]">
            He walked into world cricket from West Delhi and rewired the ceiling
            of every format. Eighteen years of chases, 86 international
            centuries, and 9,336 IPL runs that turned pressure into craft.
          </p>
          <div className="lg:col-span-4 lg:text-right">
            <span className="font-display font-black text-3xl md:text-4xl uppercase tracking-tight text-[#17376F]">
              THE HISTORY
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 2. HOBART 2012 EDITORIAL POSTER INTERLUDE — Clean, single-glance readable wordmark
 */
export function HobartSplitInterlude() {
  return (
    <section
      data-nav-theme="light"
      className="relative bg-[#ECE8DC] text-[#17376F] py-20 md:py-28 border-y border-[#000000]/15 overflow-hidden"
    >
      <div className="max-w-[1540px] mx-auto px-5 md:px-10">
        {/* Clean Full-Word Monumental Header Row: HOBART + 2012 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#17376F]/20">
          <div>
            <p className="font-editorial italic font-semibold text-lg md:text-xl text-[#E4332A] mb-2">
              February 28, 2012 · Bellerive Oval · Commonwealth Bank Series
            </p>
            <h2 className="font-display font-black text-[clamp(5.2rem,14.5vw,13.5rem)] uppercase leading-[0.8] tracking-[-0.03em] text-[#17376F] select-none">
              HOBART
            </h2>
          </div>

          <div className="font-display font-black text-[clamp(4.6rem,11vw,10.5rem)] uppercase leading-[0.8] tracking-[-0.03em] text-[#E4332A] md:text-right tabular-nums select-none">
            2012
          </div>
        </div>

        {/* Balanced Editorial Feature Row: Archival Photo + Chase Breakdown */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="vk-frame-red w-full max-w-[440px] shadow-[0_24px_60px_rgba(23,55,111,0.14)]">
              <div className="relative aspect-[4/3.2] overflow-hidden bg-[#17376F] editorial-grain">
                <img
                  src="/topKnocks/hobart.jpeg"
                  alt="Virat Kohli 133* off 86 balls at Hobart"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <p className="text-[24px] sm:text-[28px] md:text-[32px] font-medium leading-[1.2] tracking-[-0.025em] text-[#000000]">
              <em className="font-editorial italic font-semibold text-[#17376F]">
                133* (86) in Hobart
              </em>{" "}
              chased 321 in 36.4 overs against Lasith Malinga at full tilt.
              Target scores in white-ball cricket stopped feeling safe that
              night.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#17376F]/20 tabular-nums">
              <div>
                <div className="font-display font-black text-4xl sm:text-5xl text-[#E4332A] leading-none">
                  133*
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#17376F]/75 mt-1.5">
                  Off 86 Balls
                </div>
              </div>
              <div>
                <div className="font-display font-black text-4xl sm:text-5xl text-[#17376F] leading-none">
                  36.4
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#17376F]/75 mt-1.5">
                  Overs to Chase 321
                </div>
              </div>
              <div>
                <div className="font-display font-black text-4xl sm:text-5xl text-[#17376F] leading-none">
                  154.65
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#17376F]/75 mt-1.5">
                  Strike Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. COLOSSAL CENTERED STACKED QUOTE + FLOATING RED-FRAMED PHOTO (mirrors dy-live-4-wave.png)
 */
export function MelbournePosterInterlude() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section
      ref={ref}
      data-nav-theme="light"
      className="relative bg-[#ECE8DC] text-[#17376F] py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 relative">
        <p className="text-center font-editorial italic font-semibold text-xl md:text-2xl text-[#E4332A] mb-6 tabular-nums">
          October 23, 2022 · Melbourne Cricket Ground · 90,293 Spectators
        </p>

        {/* Colossal Stacked Centered Navy Display Statement */}
        <h2 className="font-display font-black text-[clamp(4.4rem,12.2vw,12.2rem)] uppercase leading-[0.82] tracking-[-0.025em] text-[#17376F] text-center max-w-[1100px] mx-auto select-none">
          “82* AT THE MCG.”
          <br />
          28 OFF 8 TURNED
          <br />
          INTO IMMORTALITY.
        </h2>

        {/* Floating Red-Framed Photo Parallaxing over Right Edge of Colossal Blue Letters */}
        <motion.div
          style={{ y: photoY }}
          className="mt-10 md:mt-0 md:absolute md:top-16 md:right-8 lg:right-16 w-[250px] sm:w-[290px] mx-auto vk-frame-red shadow-[0_26px_60px_rgba(0,0,0,0.2)]"
        >
          <div className="relative aspect-square overflow-hidden bg-[#000000] editorial-grain">
            <img
              src="/topKnocks/mcg.jpg"
              alt="Virat Kohli celebrating 82* vs Pakistan at MCG"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * 4. WORLD WIDE CHASE MASTER + PEAK #1 ICC RANKINGS (mirrors dy-live-5-worldwide.png)
 */
const RANK_THEMES = [
  {
    sectionBg: "#ECE8DC",
    activeRowBg: "bg-[#17376F] text-[#ECE8DC]",
    idleHoverBg: "hover:bg-[#17376F]/8 text-[#000000]",
    accentBorder: "border-l-[#EFEE32]",
  },
  {
    sectionBg: "#DFE8F6",
    activeRowBg: "bg-[#1B468C] text-[#ECE8DC]",
    idleHoverBg: "hover:bg-[#1B468C]/10 text-[#000000]",
    accentBorder: "border-l-[#EFEE32]",
  },
  {
    sectionBg: "#F5E4DF",
    activeRowBg: "bg-[#9E211A] text-[#ECE8DC]",
    idleHoverBg: "hover:bg-[#9E211A]/10 text-[#000000]",
    accentBorder: "border-l-[#EFEE32]",
  },
] as const;

export function WorldWideChaseInterlude() {
  const [selectedRankIdx, setSelectedRankIdx] = useState(0);
  const currentRank = PEAK_RANKINGS[selectedRankIdx];
  const currentTheme = RANK_THEMES[selectedRankIdx] ?? RANK_THEMES[0];

  return (
    <section
      id="chase-master"
      data-nav-theme="light"
      style={{ backgroundColor: currentTheme.sectionBg }}
      className="relative text-[#17376F] py-20 md:py-32 border-t border-[#000000]/15 transition-colors duration-500 ease-out"
    >
      <div className="max-w-[1540px] mx-auto px-5 md:px-10">
        {/* Colossal WORLD + 1.5x Cursive Crimson Class Accent + Tracked CHASEMASTER underneath */}
        <div className="text-center pb-16 md:pb-24 border-b border-[#17376F]/20">
          <h2 className="relative inline-flex flex-col items-center justify-center mx-auto select-none">
            <span className="font-display font-black text-[clamp(6.8rem,25vw,25rem)] uppercase leading-[0.78] tracking-[-0.03em] text-[#17376F]">
              WORLD
            </span>
            <span
              aria-label="Class"
              className="font-cursive font-bold text-[clamp(5.7rem,16.5vw,15.75rem)] leading-[0.84] tracking-[0.01em] text-[#E4332A] -mt-[0.38em] -rotate-[3deg] [text-shadow:0_4px_0_rgba(236,232,220,0.96),0_12px_28px_rgba(23,55,111,0.2)]"
            >
              Class
            </span>
          </h2>
          <div
            aria-label="Chase Master"
            className="mt-7 md:mt-10 max-w-[1160px] mx-auto flex items-center justify-between px-2 font-sans font-semibold text-sm sm:text-base md:text-xl text-[#17376F] uppercase"
          >
            {CHASE_LETTERS.map((letter, idx) => (
              <motion.span
                key={`${letter}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: idx * 0.03, duration: 0.4 }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </div>

        {/* 4-Column Chase Architecture Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#17376F]/20 divide-y sm:divide-y-0 sm:divide-x divide-[#17376F]/15">
          {CHASE_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-9 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="font-display font-black text-6xl md:text-7xl text-[#E4332A] leading-none tabular-nums">
                  {metric.value}
                </div>
                <h3 className="font-semibold text-base text-[#000000] mt-3">
                  {metric.label}
                </h3>
                <p className="font-editorial italic text-sm text-[#17376F]/80 mt-0.5">
                  {metric.context}
                </p>
              </div>

              <dl className="mt-6 pt-4 border-t border-[#17376F]/15 space-y-1.5 text-xs tabular-nums">
                {metric.leaders.map((opp) => (
                  <div
                    key={opp.nation}
                    className="flex items-center justify-between text-[#000000]/80"
                  >
                    <dt>{opp.nation}</dt>
                    <dd className="font-semibold text-[#17376F]">
                      {opp.figure}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Peak #1 ICC Rankings Across All 3 Formats (937 / 911 / 909) */}
        <div className="pt-16 md:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-editorial italic font-semibold text-base text-[#E4332A]">
                First Batter in History to Cross 900 Rating Points in All 3 Formats
              </p>
              <h3 className="font-display font-black text-5xl md:text-7xl uppercase leading-[0.84] text-[#17376F] mt-1">
                Peak No. 1 Across Every Format
              </h3>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#17376F]/70">
              Hover or select a format to inspect peak archival plates
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 divide-y divide-[#17376F]/20 border-y border-[#17376F]/20">
              {PEAK_RANKINGS.map((rank, idx) => {
                const isSelected = idx === selectedRankIdx;
                const rowTheme = RANK_THEMES[idx] ?? RANK_THEMES[0];
                return (
                  <button
                    key={rank.format}
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setSelectedRankIdx(idx)}
                    onPointerEnter={() => setSelectedRankIdx(idx)}
                    onFocus={() => setSelectedRankIdx(idx)}
                    onClick={() => setSelectedRankIdx(idx)}
                    className={`group w-full py-6 px-5 text-left flex items-center justify-between gap-4 border-l-4 transition-all duration-300 ease-out cursor-pointer ${
                      isSelected
                        ? `${rowTheme.activeRowBg} ${rowTheme.accentBorder} translate-x-1 shadow-[0_14px_34px_rgba(23,55,111,0.16)]`
                        : `${rowTheme.idleHoverBg} border-l-transparent hover:translate-x-1`
                    }`}
                  >
                    <div>
                      <div
                        className={`font-editorial italic text-sm transition-colors duration-300 ${
                          isSelected ? "text-[#EFEE32]" : "text-[#E4332A]"
                        }`}
                      >
                        Peak Year {rank.year} · ICC Rank #{rank.rank}
                      </div>
                      <div className="font-display font-black text-4xl md:text-5xl uppercase leading-none mt-1">
                        {rank.format}
                      </div>
                      <p
                        className={`text-xs mt-1.5 max-w-sm transition-colors duration-300 ${
                          isSelected ? "text-[#ECE8DC]/85" : "text-[#57534E]"
                        }`}
                      >
                        {rank.note}
                      </p>
                    </div>
                    <div className="text-right tabular-nums shrink-0">
                      <div
                        className={`font-display font-black text-6xl md:text-7xl leading-none transition-colors duration-300 ${
                          isSelected ? "text-[#EFEE32]" : "text-[#17376F]"
                        }`}
                      >
                        {rank.rating}
                      </div>
                      <div
                        className={`text-[11px] uppercase tracking-widest mt-1 transition-colors duration-300 ${
                          isSelected ? "text-[#ECE8DC]/75" : "text-[#57534E]"
                        }`}
                      >
                        Peak Points
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-6">
              {[0, 1].map((plateSlot) => (
                <div
                  key={plateSlot}
                  className="vk-frame-red shadow-[0_20px_50px_rgba(23,55,111,0.14)] transition-transform duration-500 ease-out hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#17376F] editorial-grain">
                    {PEAK_RANKINGS.map((rank, rankIdx) => {
                      const isActive = rankIdx === selectedRankIdx;
                      return (
                        <img
                          key={`${rank.format}-${plateSlot}`}
                          src={rank.imageUrl[plateSlot]}
                          alt={`Virat Kohli Peak #1 ${rank.format} archival plate ${plateSlot + 1}`}
                          referrerPolicy="no-referrer"
                          aria-hidden={!isActive}
                          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out ${
                            isActive
                              ? "opacity-100 scale-100 z-10"
                              : "opacity-0 scale-[1.05] z-0 pointer-events-none"
                          }`}
                        />
                      );
                    })}
                    <div className="absolute bottom-2 left-2 z-20 bg-[#17376F]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EFEE32] tabular-nums transition-all duration-300">
                      {currentRank.format} · {currentRank.rating} pts
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 5. ROYAL BLUE RECOGNITION SPREAD (mirrors dy-live-6-time100.png: 100 MOST INFLUENTIAL PEOPLE / by TIME)
 */
export function IccRecognitionInterlude() {
  return (
    <>
      <TornEdgeDivider topColor="#ECE8DC" bottomColor="#244A98" />
      <section
        data-nav-theme="dark"
        className="relative bg-[#244A98] text-[#ECE8DC] py-20 md:py-28 overflow-hidden"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left 7 Cols: Colossal Cream Stacked Display */}
          <div className="lg:col-span-7 font-display font-black text-[clamp(4.6rem,12.2vw,12.2rem)] uppercase leading-[0.8] tracking-[-0.025em] text-[#ECE8DC] select-none">
            <div className="text-[#EFEE32]">10x</div>
            <div>ICC AWARD</div>
            <div>WINNER &amp;</div>
            <div>DECADE</div>
            <div>KING</div>
          </div>

          {/* Right 5 Cols: Italic "by" + Colossal "ICC" top, Large Crisp Editorial Prose bottom */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12 py-2">
            <div className="flex items-baseline gap-4">
              <span className="font-editorial italic font-semibold text-4xl md:text-6xl text-[#ECE8DC]">
                by
              </span>
              <span className="font-display font-black text-[clamp(5.5rem,13vw,13rem)] uppercase leading-[0.78] tracking-[-0.03em] text-[#ECE8DC] select-none">
                ICC
              </span>
            </div>

            <div className="space-y-6">
              <div className="vk-frame-yellow w-56 shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#17376F]">
                  <img
                    src="/trophies/TestMace.jpeg"
                    alt="Virat Kohli holding the ICC Test Mace"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-[22px] sm:text-[26px] md:text-[29px] font-medium leading-[1.22] tracking-[-0.02em] text-[#ECE8DC] max-w-lg">
                The recognition confirms what the scorecards already made clear:
                four ODI Player of the Year crowns, two Sir Garfield Sobers
                Trophies, and Sir Garfield Sobers Male Cricketer of the Decade
                (2011–2020).
              </p>
            </div>
          </div>
        </div>
      </section>
      <TornEdgeDivider topColor="#244A98" bottomColor="#ECE8DC" flip />
    </>
  );
}

/**
 * 6. RECORD EXPLOSION + COMPLETE DECEMBER 2026 CAREER FORMAT LEDGER
 * (mirrors dy-live-7-despacito.png with yellow-framed floating archival plate!)
 */
export function RecordLedgerInterlude() {
  const [selectedFormat, setSelectedFormat] = useState<FormatKey>("ALL");
  const activeStats = getLedgerMetricsForFormat(selectedFormat);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [55, -55]);

  return (
    <>
      <TornEdgeDivider topColor="#ECE8DC" bottomColor="#244A98" />
      <section
        ref={ref}
        id="ledger"
        data-nav-theme="dark"
        className="relative bg-[#244A98] text-[#ECE8DC] py-20 md:py-28 overflow-hidden"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          {/* Monumental Centered Record Explosion with Matted Yellow-Framed Photo beside it */}
          <div className="relative pb-16 border-b border-[#ECE8DC]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              style={{ y: photoY }}
              className="lg:col-span-3 flex justify-center lg:justify-start"
            >
              <div className="w-[190px] sm:w-[225px] vk-frame-yellow shadow-2xl">
                <div className="relative aspect-square overflow-hidden bg-[#17376F] editorial-grain">
                  <img
                    src="/topKnocks/wankhede.jpeg"
                    alt="Virat Kohli celebrating 50th ODI century at Wankhede"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-9 text-center lg:text-left">
              <p className="font-display font-black text-3xl md:text-5xl text-[#EFEE32] tabular-nums">
                2008 — 2026 · ALL-TIME RECORD
              </p>
              <h2 className="mt-2 font-display font-black text-[clamp(4rem,10.8vw,10.8rem)] uppercase leading-[0.82] tracking-[-0.025em] text-[#ECE8DC] select-none">
                55 ODI CENTURIES
                <br />
                <span className="font-editorial italic font-semibold normal-case text-[0.52em] text-[#EFEE32] align-middle pr-3">
                  &amp;
                </span>
                28,601 RUNS
              </h2>
            </div>
          </div>

          {/* Interactive 5-Format Career Ledger (December 2026 Verified) */}
          <div className="pt-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="font-editorial italic font-semibold text-base text-[#EFEE32]">
                  Complete Career Statistics · Verified {CAREER_LAST_UPDATED}
                </p>
                <h3 className="font-display font-black text-5xl md:text-6xl uppercase leading-[0.85] text-white mt-1">
                  {activeStats.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ECE8DC]/75 mt-2">
                  {activeStats.span} · {activeStats.status}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter career statistics by cricket format"
                className="flex flex-wrap items-center gap-1.5"
              >
                {FORMAT_TABS.map((fmt) => {
                  const isActive = fmt.key === selectedFormat;
                  return (
                    <button
                      key={fmt.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedFormat(fmt.key)}
                      className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap cursor-pointer border ${
                        isActive
                          ? "bg-[#EFEE32] text-[#17376F] border-[#EFEE32]"
                          : "bg-transparent text-[#ECE8DC] border-[#ECE8DC]/30 hover:border-[#EFEE32] hover:text-[#EFEE32]"
                      }`}
                    >
                      {fmt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[#ECE8DC]/20 py-10 tabular-nums">
              {[
                { label: "Matches", value: formatIndianNumber(activeStats.matches) },
                { label: "Innings", value: formatIndianNumber(activeStats.innings) },
                { label: "Total Runs", value: formatIndianNumber(activeStats.runs), accent: true },
                { label: "Batting Average", value: activeStats.average.toFixed(2) },
                {
                  label: activeStats.strikeRate ? "Strike Rate" : "Combined Format Role",
                  value: activeStats.strikeRate ? activeStats.strikeRate.toFixed(2) : "All-Format",
                },
                { label: "Centuries (100s)", value: String(activeStats.hundreds), accent: true },
                { label: "Half-Centuries (50s)", value: String(activeStats.fifties) },
                { label: "Highest Score", value: activeStats.highestScore },
              ].map((cell) => (
                <div key={cell.label}>
                  <div
                    className={`font-display font-black text-5xl md:text-6xl leading-none ${
                      cell.accent ? "text-[#EFEE32]" : "text-[#ECE8DC]"
                    }`}
                  >
                    {cell.value}
                  </div>
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#ECE8DC]/75 mt-2">
                    {cell.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-base md:text-lg text-[#ECE8DC]/90 max-w-3xl">
              {activeStats.highlight}
            </p>
          </div>
        </div>
      </section>
      <TornEdgeDivider topColor="#244A98" bottomColor="#ECE8DC" flip />
    </>
  );
}
