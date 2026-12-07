"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { TimelineEntry } from "../../data/kohli_chronicle";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Crisp single-digit mechanical odometer reel:
 * Uses exact `1em` cell heights and CSS `translateY(-digit em)` so the exact year
 * renders immediately on frame 0 with zero stray zeros, then rolls smoothly when changed.
 */
function OdometerReel({ digit }: { digit: number }) {
  const safeDigit = Math.max(0, Math.min(9, digit));
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1em] w-[0.58em] overflow-hidden leading-none align-top"
    >
      <span
        style={{ transform: `translate3d(0, -${safeDigit}em, 0)` }}
        className="flex flex-col leading-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex h-[1em] shrink-0 items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function CenterLinePhoto({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative z-10 md:-ml-10 lg:-ml-14 mb-8 w-full max-w-[380px]"
    >
      {/* Cream break mask cleanly interrupts the 1px black vertical center axis above/below the photo */}
      <div className="bg-[#ECE8DC] py-3">
        <div className="vk-frame-red shadow-[0_20px_50px_rgba(23,55,111,0.12)]">
          <div className="relative aspect-[4/4.3] overflow-hidden bg-[#17376F] editorial-grain">
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
      <p className="mt-2 font-editorial italic text-xs md:text-sm text-[#17376F]/85">
        {caption}
      </p>
    </motion.div>
  );
}

interface SplitOdometerChapterProps {
  id: string;
  eraLabel: string;
  entries: TimelineEntry[];
}

/**
 * 50/50 split-axis mechanical odometer timeline across all 3 eras:
 * - Razor-thin 1px solid black vertical center hairline on md+
 * - Left 50%: Colossal Deep Navy (#17376F) sticky 4-digit rolling odometer + interactive year buttons
 * - Right 50%: Red-framed matted archival photos straddling the center line + editorial prose
 */
export function SplitOdometerChapter({
  id,
  eraLabel,
  entries,
}: SplitOdometerChapterProps) {
  const [activeYear, setActiveYear] = useState(entries[0]?.year ?? "2008");
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const manualLockUntilRef = useRef<number>(0);

  // Deterministic scroll-spy that picks whichever entry is closest to the viewport reading focus line
  useEffect(() => {
    if (!entries.length) return;
    setActiveYear(entries[0].year);

    let rafId = 0;

    const syncActiveYear = () => {
      rafId = 0;
      if (Date.now() < manualLockUntilRef.current) return;

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;
      const secRect = sectionEl.getBoundingClientRect();
      // Only update while this chapter overlaps the viewport
      if (secRect.bottom < 0 || secRect.top > window.innerHeight) return;

      const focusY = window.innerHeight * 0.42;
      let bestYear = entries[0].year;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const entry of entries) {
        const node = itemRefs.current.get(entry.year);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.45;
        const distance = Math.abs(centerY - focusY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestYear = entry.year;
        }
      }

      setActiveYear((prev) => (prev === bestYear ? prev : bestYear));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncActiveYear);
      }
    };

    syncActiveYear();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries]);

  const handleSelectYear = useCallback((year: string) => {
    // Lock scroll-spy briefly so smooth scrolling doesn't overwrite the chosen year mid-flight
    manualLockUntilRef.current = Date.now() + 900;
    setActiveYear(year);

    const target = itemRefs.current.get(year);
    if (target) {
      const rect = target.getBoundingClientRect();
      const targetTop = rect.top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  }, []);

  const yearDigits = activeYear
    .padStart(4, "0")
    .slice(0, 4)
    .split("")
    .map((ch) => Number.parseInt(ch, 10) || 0);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-nav-theme="light"
      className="relative bg-[#ECE8DC] text-[#000000] py-20 md:py-28 scroll-mt-20"
    >
      {/* Razor-thin 1px vertical center axis on md+ */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 w-px bg-[#000000]/80"
      />

      <div className="max-w-[1540px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 items-start">
        {/* LEFT 50%: Sticky Colossal Deep Navy Mechanical Odometer */}
        <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-center md:pr-8 md:pt-[72px] z-20">
          <div className="flex flex-wrap sm:flex-nowrap items-end gap-3 sm:gap-4">
            <span className="font-editorial italic font-semibold text-sm sm:text-base text-[#17376F] pb-2 sm:pb-3 shrink-0">
              {eraLabel}
            </span>
            <div
              aria-live="polite"
              aria-label={`Timeline year ${activeYear}`}
              data-odometer-year={activeYear}
              className="inline-flex items-center whitespace-nowrap font-display font-black text-[clamp(4.4rem,10.5vw,11.8rem)] leading-none tracking-[-0.03em] text-[#17376F] tabular-nums select-none"
            >
              <span className="sr-only">{activeYear}</span>
              {yearDigits.map((d, idx) => (
                <OdometerReel key={idx} digit={d} />
              ))}
            </div>
          </div>

          {/* Interactive Year Jump Controls beneath odometer */}
          <div
            role="group"
            aria-label={`Jump to milestone year in ${eraLabel}`}
            className="mt-6 flex flex-wrap gap-2 pl-0 sm:pl-24"
          >
            {entries.map((entry) => {
              const isCurrent = entry.year === activeYear;
              return (
                <button
                  key={entry.year}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => handleSelectYear(entry.year)}
                  className={`px-3 py-1.5 border text-xs font-bold uppercase tracking-[0.12em] tabular-nums transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? "bg-[#E4332A] text-[#ECE8DC] border-[#E4332A] shadow-sm"
                      : "bg-transparent text-[#17376F] border-[#17376F]/30 hover:border-[#17376F] hover:bg-[#17376F]/10"
                  }`}
                >
                  {entry.year}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT 50%: Editorial Narrative & Center-Axis Red-Framed Photography */}
        <div className="md:pl-10 lg:pl-14 space-y-28 md:space-y-36">
          {entries.map((entry) => (
            <article
              key={entry.year}
              data-year={entry.year}
              ref={(el) => {
                if (el) itemRefs.current.set(entry.year, el);
                else itemRefs.current.delete(entry.year);
              }}
              className="scroll-mt-32"
            >
              {/* Mobile year indicator */}
              <div className="md:hidden font-display font-black text-6xl text-[#17376F] leading-none mb-4 tabular-nums">
                {entry.year}
              </div>

              <CenterLinePhoto
                src={entry.imageUrl}
                alt={`${entry.year} — ${entry.title}`}
                caption={`${entry.year} — ${entry.subtitle}`}
              />

              {/* Large Inter Tight Editorial Copy */}
              <div className="max-w-[540px]">
                <p className="text-[22px] sm:text-[26px] md:text-[29px] font-medium leading-[1.22] tracking-[-0.025em] text-[#000000]">
                  <em className="font-editorial italic font-semibold text-[#17376F]">
                    {entry.title}.{" "}
                  </em>
                  {entry.narrative}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#000000]/15 pt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#17376F] tabular-nums">
                  <span>{entry.statCallout}</span>
                  <span className="font-editorial italic normal-case text-sm text-[#E4332A]">
                    {entry.formatTag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
