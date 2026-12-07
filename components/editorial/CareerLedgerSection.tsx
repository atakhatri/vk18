"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CAREER_LAST_UPDATED,
  type FormatKey,
} from "../../data/kohli_chronicle";
import {
  formatIndianNumber,
  getLedgerMetricsForFormat,
} from "../../lib/kohliMetrics";

const FORMAT_TABS: { key: FormatKey; label: string }[] = [
  { key: "ALL", label: "All International" },
  { key: "ODI", label: "ODI (Active)" },
  { key: "TEST", label: "Test" },
  { key: "T20I", label: "T20I" },
  { key: "IPL", label: "IPL (RCB)" },
];

export function CareerLedgerSection() {
  const [selectedFormat, setSelectedFormat] = useState<FormatKey>("ALL");
  const ledger = getLedgerMetricsForFormat(selectedFormat);

  const statRows = [
    { label: "Total Runs", value: formatIndianNumber(ledger.runs) },
    { label: "Centuries (100s)", value: String(ledger.hundreds) },
    { label: "Half-Centuries (50s)", value: String(ledger.fifties) },
    { label: "Batting Average", value: ledger.average.toFixed(2) },
    { label: "Matches Played", value: String(ledger.matches) },
    { label: "Highest Score", value: ledger.highestScore },
    ...(ledger.strikeRate
      ? [{ label: "Strike Rate", value: ledger.strikeRate.toFixed(2) }]
      : [{ label: "Innings Batted", value: String(ledger.innings) }]),
  ];

  return (
    <section
      id="ledger"
      className="relative bg-[#244A98] text-[#ECE8DC] overflow-hidden"
    >
      {/* Monumental Architectural Split Typography (echoing NO MER CY 19 95) */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-20 pb-14 border-b border-[#ECE8DC]/20">
        <div className="grid grid-cols-12 items-center gap-4 text-center md:text-left">
          <div className="col-span-3 md:col-span-3">
            <span className="font-display font-black text-[clamp(4.5rem,13vw,13rem)] leading-[0.8] text-[#ECE8DC] block tabular-nums">
              86
            </span>
            <span className="font-editorial italic text-xs md:text-sm text-[#E8EC28] block mt-2">
              International Tons
            </span>
          </div>

          <div className="col-span-6 md:col-span-6 text-center">
            <h2 className="font-display font-black text-[clamp(3.8rem,10.5vw,10.5rem)] uppercase leading-[0.82] tracking-tight text-white">
              THE
              <br />
              NUMBERS
            </h2>
          </div>

          <div className="col-span-3 md:col-span-3 text-right">
            <span className="font-display font-black text-[clamp(4.5rem,13vw,13rem)] leading-[0.8] text-[#E8EC28] block tabular-nums">
              55
            </span>
            <span className="font-editorial italic text-xs md:text-sm text-[#ECE8DC]/85 block mt-2">
              ODI Record
            </span>
          </div>
        </div>

        <p className="mt-10 max-w-2xl mx-auto text-center font-editorial italic text-xl md:text-2xl text-[#ECE8DC]/90 leading-relaxed">
          “28,601 international runs and 9,336 IPL runs — verified through{" "}
          {CAREER_LAST_UPDATED}.”
        </p>
      </div>

      {/* Interactive Format Ledger */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20">
        {/* Format Selector Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#ECE8DC]/20">
          <div>
            <p className="font-editorial italic text-sm text-[#E8EC28]">
              Interactive Career Dossier · {CAREER_LAST_UPDATED}
            </p>
            <h3 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight mt-1">
              {ledger.title}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Select cricket format statistics"
            className="flex flex-wrap gap-1.5"
          >
            {FORMAT_TABS.map((tab) => {
              const active = selectedFormat === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFormat(tab.key)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#E8EC28] text-[#0A0A0A]"
                      : "bg-[#1A3775] text-[#ECE8DC]/85 hover:bg-[#ECE8DC]/15 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ledger Content Split */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFormat}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-stretch"
          >
            {/* Left Data Matrix */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#ECE8DC]/75 mb-6">
                  <span>{ledger.span}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#E8EC28] font-semibold">
                    {ledger.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-8 border-t border-[#ECE8DC]/20 pt-8 tabular-nums">
                  {statRows.map((row) => (
                    <div key={row.label}>
                      <div className="font-display font-black text-5xl md:text-6xl text-white leading-none">
                        {row.value}
                      </div>
                      <div className="text-xs font-medium text-[#ECE8DC]/70 mt-2">
                        {row.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#ECE8DC]/20">
                <p className="text-base md:text-lg text-[#ECE8DC]/90 leading-relaxed max-w-xl">
                  {ledger.highlight}
                </p>
              </div>
            </div>

            {/* Right Editorial Portrait Plate */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[340px] bg-[#18336B] overflow-hidden editorial-grain">
                <img
                  src={ledger.imageUrl}
                  alt={`Virat Kohli in ${ledger.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#ECE8DC]">
                  <div>
                    <div className="font-editorial italic text-sm text-[#E8EC28]">
                      {ledger.span}
                    </div>
                    <div className="font-display font-black text-3xl uppercase leading-none mt-1">
                      {formatIndianNumber(ledger.runs)} Runs
                    </div>
                  </div>
                  <div className="text-right tabular-nums">
                    <div className="text-xs text-[#ECE8DC]/75">100s / 50s</div>
                    <div className="font-display font-black text-2xl leading-none">
                      {ledger.hundreds} / {ledger.fifties}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
