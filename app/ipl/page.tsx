"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  CAREER_LAST_UPDATED,
  IPL_CHAMPIONSHIPS,
  IPL_PARTNERSHIPS,
  IPL_SEASONS,
  ORANGE_CAP_SEASONS,
  type IplSeasonRecord,
} from "../../data/kohli_chronicle";
import { formatIndianNumber } from "../../lib/kohliMetrics";
import { VkMonogram } from "../../components/editorial/VkMonogram";
import { TornEdgeDivider } from "../../components/editorial/TornEdgeDivider";
import { EditorialFooter } from "../../components/editorial/EditorialFooter";

type SeasonMetricMode = "runs" | "average" | "strikeRate";

export default function IplChroniclePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  const [metricMode, setMetricMode] = useState<SeasonMetricMode>("runs");
  const [activeSeason, setActiveSeason] = useState<IplSeasonRecord>(
    IPL_SEASONS[IPL_SEASONS.length - 1],
  );

  const metricConfig: Record<
    SeasonMetricMode,
    {
      label: string;
      max: number;
      format: (s: IplSeasonRecord) => string;
      value: (s: IplSeasonRecord) => number;
    }
  > = {
    runs: {
      label: "Season Runs",
      max: 973,
      format: (s) => String(s.runs),
      value: (s) => s.runs,
    },
    average: {
      label: "Batting Average",
      max: 81.08,
      format: (s) => s.average.toFixed(1),
      value: (s) => s.average,
    },
    strikeRate: {
      label: "Strike Rate",
      max: 165.85,
      format: (s) => s.strikeRate.toFixed(1),
      value: (s) => s.strikeRate,
    },
  };

  const currentCfg = metricConfig[metricMode];

  return (
    <main className="min-h-screen bg-[#ECE8DC] text-[#000000]">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#EFEE32] origin-left z-[60]"
      />

      {/* =================================================================
          BAND 1: PURE CRIMSON POSTER HERO (2008–2026 RCB DYNASTY)
      ================================================================= */}
      <section
        data-nav-theme="dark"
        className="relative min-h-screen bg-[#E4332A] text-[#ECE8DC] flex flex-col justify-between overflow-hidden pt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <VkMonogram className="w-[88vw] max-w-[1200px] h-auto text-[#ECE8DC]/12" />
        </div>

        <div className="relative z-10 max-w-[1540px] w-full mx-auto px-5 md:px-10 pt-4 flex-1 flex flex-col justify-center">
          <div className="relative flex flex-col md:flex-row items-center md:items-start justify-center gap-2 md:gap-4 mb-2">
            <p className="font-editorial italic font-semibold text-base md:text-xl text-[#EFEE32] md:pt-2 shrink-0">
              2008 — 2026 · {CAREER_LAST_UPDATED}
            </p>
            <h1 className="font-display font-black text-[clamp(4.4rem,13vw,12.5rem)] uppercase leading-[0.8] tracking-[-0.025em] text-[#EFEE32] text-center select-none">
              IPL DYNASTY
            </h1>
          </div>

          <div className="relative mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="vk-frame-yellow shadow-2xl">
                <div className="relative h-[280px] sm:h-[340px] lg:h-[375px] bg-[#000000] overflow-hidden editorial-grain">
                  <img
                    src="/ipl/ipl_web.jpeg"
                    alt="Virat Kohli celebrating in Royal Challengers Bengaluru jersey"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="font-editorial italic text-sm text-[#EFEE32]">
                        19 Seasons · 1 Franchise · Back-to-Back Champions
                      </div>
                      <div className="font-display font-black text-4xl md:text-5xl uppercase leading-none text-white tabular-nums">
                        9,336 All-Time IPL Runs
                      </div>
                    </div>
                    <a
                      href="#season-ledger"
                      className="hairline-cta font-display font-black text-xl uppercase tracking-[0.14em] text-[#EFEE32] hover:text-white transition-colors"
                    >
                      19 Seasons
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 pb-2 space-y-5">
              <p className="text-[20px] md:text-[24px] font-medium leading-[1.24] tracking-[-0.02em] text-[#ECE8DC]">
                Nineteen unbroken seasons in Bengaluru red and gold. From the
                973-run storm of 2016 to lifting back-to-back championships in
                2025 and 2026 — striking at a career-best{" "}
                <strong className="text-[#EFEE32]">165.85</strong> in 2026 with
                an unbeaten 75* (42) in the final.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#ECE8DC]/30 tabular-nums">
                <div>
                  <div className="font-display font-black text-4xl text-[#EFEE32] leading-none">
                    9 / 68
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#ECE8DC]/85 mt-1">
                    Centuries / Fifties
                  </div>
                </div>
                <div>
                  <div className="font-display font-black text-4xl text-white leading-none">
                    165.85
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#ECE8DC]/85 mt-1">
                    2026 Strike Rate
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Grounded IPL Career Strip */}
        <div className="relative z-10 mt-6 border-t border-[#ECE8DC]/25 bg-[#000000]/25">
          <div className="max-w-[1540px] mx-auto px-5 md:px-10 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 tabular-nums">
            {[
              { v: "283", l: "Matches" },
              { v: "9,336", l: "Total Runs" },
              { v: "40.42", l: "Career Avg" },
              { v: "134.80", l: "Career SR" },
              { v: "844 / 316", l: "4s / 6s" },
              { v: "113*", l: "Highest Score" },
            ].map((item) => (
              <div key={item.l}>
                <div className="font-display font-black text-3xl md:text-4xl text-[#EFEE32] leading-none">
                  {item.v}
                </div>
                <div className="text-xs text-[#ECE8DC]/90 mt-1">{item.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TornEdgeDivider topColor="#E4332A" bottomColor="#ECE8DC" />

      {/* =================================================================
          BAND 2: INTERACTIVE 19-SEASON METRIC EXPLORER (WARM CREAM)
      ================================================================= */}
      <section
        id="season-ledger"
        data-nav-theme="light"
        className="bg-[#ECE8DC] text-[#000000] py-20 md:py-28"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#17376F]/20">
            <div>
              <p className="font-editorial italic font-semibold text-lg text-[#E4332A] mb-1">
                2008 — 2026 Complete Season-by-Season Ledger
              </p>
              <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.82] text-[#17376F]">
                Nineteen Seasons in Numbers
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select IPL season chart metric"
              className="flex items-center gap-1.5"
            >
              {(["runs", "average", "strikeRate"] as SeasonMetricMode[]).map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={metricMode === mode}
                    onClick={() => setMetricMode(mode)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      metricMode === mode
                        ? "bg-[#E4332A] text-[#ECE8DC] border-[#E4332A]"
                        : "bg-transparent text-[#17376F] border-[#17376F]/30 hover:border-[#E4332A] hover:text-[#E4332A]"
                    }`}
                  >
                    {metricConfig[mode].label}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* 19-Bar Interactive Chart */}
          <div className="mt-10 grid grid-cols-19 gap-1 sm:gap-2 items-end h-72 pb-2 border-b border-[#17376F]/25">
            {IPL_SEASONS.map((season) => {
              const val = currentCfg.value(season);
              const pct = Math.max(
                12,
                Math.round((val / currentCfg.max) * 100),
              );
              const isSelected = activeSeason.year === season.year;
              const barColor = season.champion
                ? "bg-[#E4332A]"
                : season.orangeCap
                  ? "bg-[#17376F]"
                  : "bg-[#000000]/70";

              return (
                <button
                  key={season.year}
                  type="button"
                  onClick={() => setActiveSeason(season)}
                  aria-label={`IPL ${season.year}: ${currentCfg.label} ${currentCfg.format(season)}`}
                  aria-pressed={isSelected}
                  className="group h-full flex flex-col justify-end items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17376F]"
                >
                  <span
                    className={`text-[10px] font-bold tabular-nums mb-1 transition-opacity ${
                      isSelected
                        ? "opacity-100 text-[#E4332A]"
                        : "opacity-0 group-hover:opacity-100 text-[#17376F]"
                    }`}
                  >
                    {currentCfg.format(season)}
                  </span>
                  <div
                    style={{ height: `${pct}%` }}
                    className={`w-full transition-all duration-300 ${barColor} ${
                      isSelected
                        ? "ring-2 ring-[#17376F] ring-offset-2 ring-offset-[#ECE8DC]"
                        : "opacity-80 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`mt-2 text-[9px] sm:text-[10px] font-bold tabular-nums ${
                      isSelected ? "text-[#E4332A]" : "text-[#57534E]"
                    }`}
                  >
                    {season.year.slice(2)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Season Detail Strip */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-4 flex items-baseline gap-4 tabular-nums">
              <span className="font-display font-black text-7xl text-[#E4332A] leading-none">
                {activeSeason.year}
              </span>
              <div>
                <div className="font-editorial italic text-sm text-[#17376F]">
                  {activeSeason.champion
                    ? "IPL Championship Season"
                    : activeSeason.orangeCap
                      ? "Orange Cap Winner"
                      : "Royal Challengers Bengaluru"}
                </div>
                <div className="font-display font-black text-3xl uppercase text-[#17376F]">
                  {formatIndianNumber(activeSeason.runs)} Runs
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-4 border-y lg:border-y-0 lg:border-x border-[#17376F]/20 py-4 lg:py-0 lg:px-6 tabular-nums">
              <div>
                <div className="font-display font-black text-3xl text-[#17376F] leading-none">
                  {activeSeason.average.toFixed(2)}
                </div>
                <div className="text-xs text-[#57534E] mt-1">Average</div>
              </div>
              <div>
                <div className="font-display font-black text-3xl text-[#17376F] leading-none">
                  {activeSeason.strikeRate.toFixed(2)}
                </div>
                <div className="text-xs text-[#57534E] mt-1">Strike Rate</div>
              </div>
              <div>
                <div className="font-display font-black text-3xl text-[#17376F] leading-none">
                  {activeSeason.hundreds}/{activeSeason.fifties}
                </div>
                <div className="text-xs text-[#57534E] mt-1">100s / 50s</div>
              </div>
            </div>

            <div className="lg:col-span-4 text-base md:text-lg font-medium text-[#000000]/90 leading-snug">
              {activeSeason.note}
            </div>
          </div>
        </div>
      </section>

      <TornEdgeDivider topColor="#ECE8DC" bottomColor="#244A98" />

      {/* =================================================================
          BAND 3: TWO-TIME ORANGE CAP EDITORIAL SPREADS (ROYAL BLUE)
      ================================================================= */}
      <section
        data-nav-theme="dark"
        className="bg-[#244A98] text-[#ECE8DC] py-20 md:py-28"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          <div className="pb-12 border-b border-[#ECE8DC]/20">
            <p className="font-editorial italic font-semibold text-lg text-[#EFEE32]">
              Two-Time Orange Cap Winner
            </p>
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.82]">
              Season Dominance
            </h2>
          </div>

          <div className="divide-y divide-[#ECE8DC]/20">
            {ORANGE_CAP_SEASONS.map((cap, idx) => (
              <div
                key={cap.year}
                className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div
                  className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="vk-frame-yellow shadow-2xl">
                    <div className="relative aspect-[16/10] bg-[#17376F] overflow-hidden editorial-grain">
                      <img
                        src={cap.imageUrl}
                        alt={`Virat Kohli Orange Cap ${cap.year}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-4 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="font-display font-black text-8xl md:text-9xl text-[#EFEE32] leading-[0.8] tabular-nums">
                    {cap.year}
                  </div>
                  <h3 className="font-display font-black text-4xl md:text-5xl uppercase text-white leading-none">
                    {cap.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#EFEE32] tabular-nums">
                    <span>{cap.runs}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cap.avg}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cap.sr}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cap.centuries}</span>
                  </div>
                  <p className="text-[20px] md:text-[23px] font-medium text-[#ECE8DC]/95 leading-[1.26] max-w-xl pt-2">
                    {cap.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TornEdgeDivider topColor="#244A98" bottomColor="#ECE8DC" flip />

      {/* =================================================================
          BAND 4: RECORD PARTNERSHIPS (WARM CREAM)
      ================================================================= */}
      <section
        data-nav-theme="light"
        className="bg-[#ECE8DC] text-[#000000] py-20 md:py-28"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          <div className="pb-12 border-b border-[#17376F]/20">
            <p className="font-editorial italic font-semibold text-lg text-[#E4332A]">
              Top Two Partnerships in IPL History
            </p>
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.82] text-[#17376F]">
              Virat &amp; AB de Villiers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
            {IPL_PARTNERSHIPS.map((stand) => (
              <article key={stand.runs} className="flex flex-col">
                <div className="vk-frame-red shadow-[0_20px_50px_rgba(23,55,111,0.12)] mb-5">
                  <div className="relative aspect-[16/10] bg-[#17376F] overflow-hidden editorial-grain">
                    <img
                      src={stand.imageUrl}
                      alt={`${stand.runs} partnership ${stand.match}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#17376F]/20 pb-3">
                  <span className="font-display font-black text-6xl md:text-7xl text-[#E4332A] leading-none tabular-nums">
                    {stand.runs}
                  </span>
                  <span className="font-editorial italic text-sm text-[#17376F] text-right">
                    {stand.match}
                  </span>
                </div>
                <h3 className="font-semibold text-xl text-[#17376F] mt-3">
                  {stand.partners}
                </h3>
                <p className="text-base md:text-lg text-[#000000]/85 leading-snug mt-2">
                  {stand.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TornEdgeDivider topColor="#ECE8DC" bottomColor="#E4332A" />

      {/* =================================================================
          BAND 5: BACK-TO-BACK 2025 & 2026 CHAMPIONSHIPS (CRIMSON)
      ================================================================= */}
      <section
        data-nav-theme="dark"
        className="bg-[#E4332A] text-[#ECE8DC] py-20 md:py-28"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#ECE8DC]/25">
            <div>
              <p className="font-editorial italic font-semibold text-lg text-[#EFEE32]">
                Eighteen Years of Loyalty Rewarded Twice Over
              </p>
              <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.82]">
                2025 &amp; 2026 Champions
              </h2>
            </div>
            <Link
              href="/"
              className="hairline-cta font-display font-black text-2xl uppercase tracking-[0.14em] text-[#EFEE32] hover:text-white transition-colors"
            >
              International Chronicle
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12">
            {IPL_CHAMPIONSHIPS.map((title) => (
              <article key={title.year} className="flex flex-col space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display font-black text-7xl md:text-8xl text-[#EFEE32] leading-none tabular-nums">
                    {title.year}
                  </span>
                  <div className="text-right">
                    <div className="font-display font-black text-2xl uppercase">
                      {title.label}
                    </div>
                    <div className="font-editorial italic text-sm text-[#ECE8DC]/90">
                      {title.opponent}
                    </div>
                  </div>
                </div>

                <div className="vk-frame-yellow shadow-2xl">
                  <div className="relative aspect-[16/10] bg-[#000000] overflow-hidden editorial-grain">
                    <img
                      src={title.imageUrl}
                      alt={`RCB IPL ${title.year} Championship Trophy`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#EFEE32] tabular-nums">
                  {title.statsLine}
                </p>
                <p className="text-lg text-[#ECE8DC]/95 leading-snug">
                  {title.details}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TornEdgeDivider topColor="#E4332A" bottomColor="#ECE8DC" flip />

      <EditorialFooter />
    </main>
  );
}
