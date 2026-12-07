"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CHASE_METRICS, PEAK_RANKINGS } from "../../data/kohli_chronicle";

const WAVE_WORD = ["C", "H", "A", "S", "E", "M", "A", "S", "T", "E", "R"];

export function ChaseWorldwideSection() {
  const [hoveredRank, setHoveredRank] = useState<(typeof PEAK_RANKINGS)[number]>(
    PEAK_RANKINGS[0],
  );

  return (
    <section
      id="chase-master"
      className="relative bg-[#ECE8DC] text-[#0A0A0A] overflow-hidden"
    >
      {/* Part A: Staggered Vertical Letter Cascade (echoing REGGAETÓN WORLD WIDE) */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#0A0A0A]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Vertical Staggered Letter Spine */}
          <div className="lg:col-span-5 flex items-center justify-between lg:justify-start lg:gap-10">
            <div
              aria-hidden="true"
              className="flex flex-col leading-[0.82] font-display font-black text-4xl sm:text-5xl md:text-6xl text-[#244A98] select-none"
            >
              {WAVE_WORD.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: (idx % 3) * 14 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.03, duration: 0.35 }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <div>
              <p className="font-editorial italic text-base text-[#E4332A] mb-2">
                Pressure Architecture
              </p>
              <h2 className="font-display font-black text-[clamp(4.2rem,9vw,8.5rem)] uppercase leading-[0.84] tracking-tight text-[#0A0A0A]">
                WORLD
                <br />
                WIDE
              </h2>
              <p className="mt-5 text-base text-[#0A0A0A]/80 max-w-xs leading-relaxed">
                31 international centuries in run chases and a world-record{" "}
                <strong className="font-semibold text-[#244A98] tabular-nums">
                  90.82
                </strong>{" "}
                average in winning ODI chases — turning target scores into
                inevitability.
              </p>
            </div>
          </div>

          {/* Right 4-Cell Editorial Chase Ledger */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {CHASE_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-t-2 border-[#0A0A0A] pt-5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display font-black text-6xl md:text-7xl text-[#244A98] leading-none tabular-nums">
                    {metric.value}
                  </div>
                  <h3 className="text-base font-bold text-[#0A0A0A] mt-3">
                    {metric.label}
                  </h3>
                  <p className="font-editorial italic text-sm text-[#57534E] mt-0.5">
                    {metric.context}
                  </p>
                </div>

                <dl className="mt-5 pt-4 border-t border-[#0A0A0A]/15 space-y-1.5 text-xs tabular-nums">
                  {metric.leaders.map((row) => (
                    <div
                      key={row.nation}
                      className="flex items-center justify-between text-[#0A0A0A]/80"
                    >
                      <dt>{row.nation}</dt>
                      <dd className="font-semibold text-[#0A0A0A]">
                        {row.figure}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part B: Peak ICC #1 Rankings Across All Three Formats */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#0A0A0A]/15">
          <div>
            <p className="font-editorial italic text-base text-[#244A98]">
              First Batter in History to Cross 900 Rating Points in All 3 Formats
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase leading-[0.88] tracking-tight mt-1">
              No. 1 Across Every Format
            </h2>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
            Select a format to inspect peak archival plates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-stretch">
          {/* Interactive Format Ranking Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#0A0A0A]/15">
            {PEAK_RANKINGS.map((item) => {
              const isSelected = hoveredRank.format === item.format;
              return (
                <button
                  key={item.format}
                  type="button"
                  onMouseEnter={() => setHoveredRank(item)}
                  onFocus={() => setHoveredRank(item)}
                  onClick={() => setHoveredRank(item)}
                  className={`py-7 px-4 text-left flex items-center justify-between gap-6 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#244A98] text-[#ECE8DC]"
                      : "hover:bg-[#0A0A0A]/5 text-[#0A0A0A]"
                  }`}
                >
                  <div>
                    <div
                      className={`font-editorial italic text-sm ${
                        isSelected ? "text-[#E8EC28]" : "text-[#244A98]"
                      }`}
                    >
                      Peak Year {item.year} · ICC Rank #{item.rank}
                    </div>
                    <div className="font-display font-black text-5xl md:text-6xl uppercase leading-none mt-1">
                      {item.format}
                    </div>
                    <p
                      className={`text-sm mt-2 max-w-md ${
                        isSelected ? "text-[#ECE8DC]/85" : "text-[#57534E]"
                      }`}
                    >
                      {item.note}
                    </p>
                  </div>

                  <div className="text-right shrink-0 tabular-nums">
                    <div
                      className={`font-display font-black text-6xl md:text-7xl leading-none ${
                        isSelected ? "text-[#E8EC28]" : "text-[#0A0A0A]"
                      }`}
                    >
                      {item.rating}
                    </div>
                    <div className="text-xs uppercase tracking-widest opacity-75 mt-1">
                      Peak Points
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dual Archival Plate Reveal */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {hoveredRank.imageUrl.map((src, i) => (
              <div
                key={`${hoveredRank.format}-${i}`}
                className="relative aspect-[3/4] bg-[#244A98] overflow-hidden editorial-grain"
              >
                <img
                  src={src}
                  alt={`Virat Kohli Peak #1 ${hoveredRank.format} portrait ${i + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 text-xs font-semibold text-[#ECE8DC] tabular-nums">
                  {hoveredRank.format} · {hoveredRank.rating} pts
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
