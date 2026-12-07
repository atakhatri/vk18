"use client";

import { useState } from "react";
import Link from "next/link";
import { IPL_SEASONS, type IplSeasonRecord } from "../../data/kohli_chronicle";
import { formatIndianNumber } from "../../lib/kohliMetrics";

export function IplCrimsonSplit() {
  const [selectedSeason, setSelectedSeason] = useState<IplSeasonRecord>(
    IPL_SEASONS[IPL_SEASONS.length - 1],
  );
  const maxRuns = 973;

  return (
    <section id="ipl-split" className="relative bg-[#E4332A] text-[#ECE8DC]">
      {/* Upper Crimson Split Narrative — Directly mirrors daddyyankee.com red split with vertical hairline */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Giant Compressed Display */}
          <div className="lg:col-span-6">
            <p className="font-editorial italic text-base md:text-lg text-[#E8EC28] mb-3">
              Royal Challengers Bengaluru · 19 Seasons · 1 Franchise
            </p>
            <h2 className="font-display font-black text-[clamp(4.5rem,11vw,10.5rem)] uppercase leading-[0.82] tracking-tight text-[#ECE8DC]">
              2025–26
              <br />
              BACK TO
              <br />
              BACK
            </h2>
          </div>

          {/* Right Split Copy with Thin Vertical Hairline Rule (like El Cangri.com on daddyyankee.com) */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#ECE8DC]/55 lg:pl-10 space-y-6">
            <p className="text-xl md:text-2xl leading-relaxed font-normal text-[#ECE8DC]">
              <em className="font-editorial italic">Royal Challengers Bengaluru</em>{" "}
              waited eighteen seasons, and Virat Kohli never walked away. In
              2025, 657 runs delivered his maiden IPL trophy. In 2026, he went
              faster than ever — 675 runs at a blistering{" "}
              <strong className="font-semibold text-[#E8EC28] tabular-nums">
                165.85 strike rate
              </strong>
              , his 9th IPL century (105* vs KKR), and an unbeaten 75* off 42 in
              the final against Gujarat Titans to defend the crown.
            </p>

            {/* Unboxed Key IPL Career Figures */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-[#ECE8DC]/25 tabular-nums">
              <div>
                <div className="font-display font-black text-4xl md:text-5xl text-[#E8EC28] leading-none">
                  9,336
                </div>
                <div className="text-xs text-[#ECE8DC]/85 mt-1">
                  All-Time IPL Runs
                </div>
              </div>
              <div>
                <div className="font-display font-black text-4xl md:text-5xl text-[#ECE8DC] leading-none">
                  9 / 68
                </div>
                <div className="text-xs text-[#ECE8DC]/85 mt-1">
                  100s / 50s (Record)
                </div>
              </div>
              <div>
                <div className="font-display font-black text-4xl md:text-5xl text-[#ECE8DC] leading-none">
                  40.42
                </div>
                <div className="text-xs text-[#ECE8DC]/85 mt-1">
                  Career Average
                </div>
              </div>
              <div>
                <div className="font-display font-black text-4xl md:text-5xl text-[#ECE8DC] leading-none">
                  2x
                </div>
                <div className="text-xs text-[#ECE8DC]/85 mt-1">
                  Champion · Orange Cap
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/ipl"
                className="hairline-cta font-display font-black text-xl uppercase tracking-[0.14em] text-[#E8EC28] hover:text-white transition-colors"
              >
                Enter Full IPL Chronicle
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive 2008–2026 Season Runs Visualizer */}
        <div className="mt-16 pt-10 border-t border-[#ECE8DC]/25">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-editorial italic text-sm text-[#E8EC28]">
                Click any season (2008–2026) to inspect exact numbers
              </p>
              <h3 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tight">
                Season-by-Season Evolution · {selectedSeason.year}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#ECE8DC]/85">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#E8EC28] inline-block" />
                Title Season (’25, ’26)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#0A0A0A] inline-block" />
                Orange Cap (’16, ’24)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#ECE8DC]/85 inline-block" />
                Regular Season
              </span>
            </div>
          </div>

          {/* 19 Interactive Vertical Season Bars */}
          <div className="grid grid-cols-19 gap-1 sm:gap-2 items-end h-56 pb-2 border-b border-[#ECE8DC]/30">
            {IPL_SEASONS.map((season) => {
              const pct = Math.max(14, Math.round((season.runs / maxRuns) * 100));
              const isSelected = selectedSeason.year === season.year;
              const barColor = season.champion
                ? "bg-[#E8EC28]"
                : season.orangeCap
                  ? "bg-[#0A0A0A]"
                  : "bg-[#ECE8DC]/80";

              return (
                <button
                  key={season.year}
                  type="button"
                  onClick={() => setSelectedSeason(season)}
                  aria-label={`IPL ${season.year}: ${season.runs} runs, strike rate ${season.strikeRate}`}
                  aria-pressed={isSelected}
                  className="group h-full flex flex-col justify-end items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span
                    className={`text-[10px] font-semibold tabular-nums mb-1 transition-opacity ${
                      isSelected
                        ? "opacity-100 text-[#E8EC28]"
                        : "opacity-0 group-hover:opacity-100 text-[#ECE8DC]"
                    }`}
                  >
                    {season.runs}
                  </span>
                  <div
                    style={{ height: `${pct}%` }}
                    className={`w-full transition-transform duration-200 ${barColor} ${
                      isSelected
                        ? "ring-2 ring-white scale-y-[1.02] origin-bottom"
                        : "opacity-80 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`mt-2 text-[9px] sm:text-[10px] font-semibold tabular-nums ${
                      isSelected ? "text-[#E8EC28]" : "text-[#ECE8DC]/75"
                    }`}
                  >
                    {season.year.slice(2)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Season Inspector Row */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex items-baseline gap-5 tabular-nums">
              <span className="font-display font-black text-6xl text-[#E8EC28] leading-none">
                {selectedSeason.year}
              </span>
              <div>
                <div className="font-display font-black text-3xl uppercase leading-none">
                  {formatIndianNumber(selectedSeason.runs)} Runs
                </div>
                <div className="text-xs text-[#ECE8DC]/85 mt-1">
                  Avg {selectedSeason.average.toFixed(2)} · SR{" "}
                  {selectedSeason.strikeRate.toFixed(2)} · HS{" "}
                  {selectedSeason.highestScore}
                </div>
              </div>
            </div>
            <div className="md:col-span-7 text-sm md:text-base text-[#ECE8DC]/95 leading-relaxed">
              {selectedSeason.note}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Editorial Stadium & Trophy Break */}
      <div className="relative h-[52vh] min-h-[360px] w-full overflow-hidden editorial-grain">
        <img
          src="/editorial/stadium-dusk.jpg"
          alt="Packed cricket stadium glowing under twilight floodlights"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-[#0A0A0A]/20 to-transparent" />
        <div className="absolute bottom-8 left-5 md:left-10 right-5 md:right-10 max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#ECE8DC]">
          <div>
            <p className="font-editorial italic text-sm text-[#E8EC28]">
              M. Chinnaswamy &amp; Beyond
            </p>
            <p className="font-display font-black text-4xl md:text-6xl uppercase leading-none">
              844 Fours · 316 Sixes · 283 Matches
            </p>
          </div>
          <Link
            href="/ipl"
            className="px-5 py-2.5 bg-[#ECE8DC] text-[#0A0A0A] hover:bg-[#E8EC28] text-xs font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Open IPL Monograph
          </Link>
        </div>
      </div>
    </section>
  );
}
