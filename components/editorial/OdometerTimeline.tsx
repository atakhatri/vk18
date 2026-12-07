"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  TIMELINE_ENTRIES,
  type TimelineEntry,
} from "../../data/kohli_chronicle";
import { filterTimelineByEra } from "../../lib/kohliMetrics";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function OdometerDigit({ digit }: { digit: string }) {
  const num = Number.isNaN(Number(digit)) ? 0 : Number(digit);
  return (
    <span className="inline-block relative h-[1em] w-[0.58em] overflow-hidden align-top tabular-nums">
      <motion.span
        animate={{ y: `-${num * 10}%` }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col leading-none"
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1em] flex items-center justify-center">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

interface OdometerTimelineProps {
  selectedEra: string;
  onSelectEra: (eraId: string) => void;
}

export function OdometerTimeline({
  selectedEra,
  onSelectEra,
}: OdometerTimelineProps) {
  const entries = filterTimelineByEra(selectedEra, TIMELINE_ENTRIES);
  const [activeEntry, setActiveEntry] = useState<TimelineEntry>(entries[0]);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    setActiveEntry(entries[0]);
  }, [selectedEra]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((o) => o.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const year = visible[0].target.getAttribute("data-year");
          const match = entries.find((e) => e.year === year);
          if (match) setActiveEntry(match);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    entries.forEach((entry) => {
      const el = itemRefs.current.get(entry.year);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entries]);

  const yearChars = (activeEntry?.year || "2008").padStart(4, "0").split("");

  const filterOptions = [
    { id: "all", label: "All Years (2008–2026)" },
    { id: "foundations", label: "1. Foundations" },
    { id: "dominance", label: "2. Dominance" },
    { id: "immortality", label: "3. Immortality" },
  ];

  return (
    <section
      id="chronicle"
      className="relative bg-[#ECE8DC] text-[#0A0A0A] border-t border-[#0A0A0A]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
        {/* Top Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0A0A0A]/15">
          <div>
            <p className="font-editorial italic text-base text-[#244A98] mb-2">
              The Chronological Ledger
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase leading-[0.9] tracking-tight">
              Eighteen Years in Motion
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter career timeline by era"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#0A0A0A]/5 border border-[#0A0A0A]/15"
          >
            {filterOptions.map((opt) => {
              const active = selectedEra === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectEra(opt.id)}
                  className={`px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#244A98] text-[#ECE8DC]"
                      : "text-[#0A0A0A]/70 hover:text-[#0A0A0A]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Odometer + Scrollable Editorial Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12">
          {/* Left Sticky Mechanical Odometer */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A]/60 pb-3 border-b border-[#0A0A0A]/15">
                <span>{activeEntry?.eraLabel}</span>
                <span>{activeEntry?.formatTag}</span>
              </div>

              {/* 4-Digit Mechanical Rolling Year */}
              <div
                aria-live="polite"
                className="font-display font-black text-[clamp(6.5rem,14vw,12.5rem)] leading-[0.88] text-[#244A98] py-6 select-none tracking-tighter"
              >
                {yearChars.map((ch, idx) => (
                  <OdometerDigit key={idx} digit={ch} />
                ))}
              </div>

              <div className="border-t border-[#0A0A0A]/15 pt-5 space-y-3">
                <p className="font-editorial italic text-xl md:text-2xl text-[#0A0A0A] leading-snug">
                  {activeEntry?.title}
                </p>
                <p className="text-sm font-semibold text-[#E4332A] tracking-wide">
                  {activeEntry?.statCallout}
                </p>

                {/* Quick Year Jump Buttons */}
                <div className="pt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold tabular-nums">
                  {entries.map((entry) => {
                    const isCur = activeEntry?.year === entry.year;
                    return (
                      <button
                        key={entry.year}
                        type="button"
                        onClick={() => {
                          setActiveEntry(entry);
                          itemRefs.current
                            .get(entry.year)
                            ?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }}
                        className={`pb-0.5 border-b-2 transition-colors cursor-pointer ${
                          isCur
                            ? "text-[#244A98] border-[#244A98]"
                            : "text-[#0A0A0A]/45 border-transparent hover:text-[#0A0A0A]"
                        }`}
                      >
                        {entry.year}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Archival Narrative & Staggered Photo Spreads */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#0A0A0A]/15">
            {entries.map((entry, idx) => {
              const isCurrent = activeEntry?.year === entry.year;
              return (
                <article
                  key={entry.year}
                  data-year={entry.year}
                  ref={(el) => {
                    if (el) itemRefs.current.set(entry.year, el);
                  }}
                  onMouseEnter={() => setActiveEntry(entry)}
                  className="py-12 first:pt-0 last:pb-0 transition-opacity duration-300"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57534E] mb-3">
                    <span className="font-semibold text-[#244A98] tabular-nums">
                      {entry.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.eraLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.formatTag}</span>
                  </div>

                  <h3 className="font-display font-black text-4xl md:text-5xl uppercase leading-[0.95] text-[#0A0A0A] mb-2 text-balance">
                    {entry.title}
                  </h3>

                  <p className="font-editorial italic text-base md:text-lg text-[#57534E] mb-5">
                    {entry.subtitle}
                  </p>

                  <p className="text-base md:text-[17px] leading-relaxed text-[#0A0A0A]/85 max-w-2xl mb-7">
                    {entry.narrative}
                  </p>

                  {/* Editorial 2-Frame Asymmetric Archival Photo Pair */}
                  <div className="grid grid-cols-12 gap-4 items-stretch">
                    <div className="col-span-12 sm:col-span-8 relative aspect-[16/10] bg-[#1C3A72] overflow-hidden editorial-grain">
                      <img
                        src={entry.imageUrl}
                        alt={`${entry.year} — ${entry.title}`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isCurrent ? "scale-[1.03]" : "scale-100"
                        }`}
                      />
                    </div>
                    {entry.secondaryImageUrl && (
                      <div className="hidden sm:block sm:col-span-4 relative bg-[#244A98] overflow-hidden editorial-grain">
                        <img
                          src={entry.secondaryImageUrl}
                          alt={`Archival view — ${entry.subtitle}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs font-editorial italic text-[#57534E]">
                    <span>
                      Fig. {String(idx + 1).padStart(2, "0")} — {entry.subtitle}
                    </span>
                    <span className="font-sans not-italic font-semibold text-[#E4332A]">
                      {entry.statCallout}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
