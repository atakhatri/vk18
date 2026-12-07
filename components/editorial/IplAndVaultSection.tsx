"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin } from "lucide-react";
import {
  IPL_CHAMPIONSHIPS,
  IPL_SEASONS,
  TOP_KNOCKS,
  TROPHY_VAULT,
  type IplSeasonRecord,
  type TopKnock,
  type TrophyRecord,
} from "../../data/kohli_chronicle";
import { formatIndianNumber } from "../../lib/kohliMetrics";
import { TornEdgeDivider } from "./TornEdgeDivider";

function getOpponentAccentClass(opponent: string, isHovered: boolean): string {
  if (opponent === "Pakistan") {
    return isHovered ? "text-emerald-400" : "text-emerald-700";
  }
  if (opponent === "Australia") {
    return isHovered ? "text-amber-400" : "text-amber-700";
  }
  if (opponent === "New Zealand") {
    return isHovered ? "text-sky-400" : "text-[#244A98]";
  }
  if (opponent === "Sri Lanka") {
    return isHovered ? "text-orange-300" : "text-orange-700";
  }
  return isHovered ? "text-[#EFEE32]" : "text-[#17376F]";
}

/**
 * Combines:
 * 1. Crimson Red IPL Back-to-Back Dynasty Split + 19-Season Interactive Bar Explorer
 * 2. Warm Cream Top Knocks Index & Trophy Vault Exhibition Plates with Lightbox Modals
 */
export function IplAndVaultSection() {
  const [selectedSeason, setSelectedSeason] = useState<IplSeasonRecord>(
    IPL_SEASONS[IPL_SEASONS.length - 1],
  );
  const [hoveredKnockId, setHoveredKnockId] = useState<string | null>(null);
  const [activeKnock, setActiveKnock] = useState<TopKnock | null>(null);
  const [activeTrophy, setActiveTrophy] = useState<TrophyRecord | null>(null);

  useEffect(() => {
    if (!activeKnock && !activeTrophy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveKnock(null);
        setActiveTrophy(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeKnock, activeTrophy]);

  const maxRuns = 973;

  return (
    <>
      {/* =================================================================
          CRIMSON RED IPL BACK-TO-BACK DYNASTY SPREAD
      ================================================================= */}
      <TornEdgeDivider topColor="#ECE8DC" bottomColor="#E4332A" />
      <section
        id="ipl-dynasty"
        data-nav-theme="dark"
        className="relative bg-[#E4332A] text-[#ECE8DC] py-20 md:py-28 overflow-hidden"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          {/* Split Header mirroring daddyyankee.com LEGEN / DADDY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#ECE8DC]/25 items-end">
            <div className="lg:col-span-7">
              <p className="font-editorial italic font-semibold text-xl text-[#EFEE32] mb-2">
                Royal Challengers Bengaluru · 19 Seasons · 1 Franchise
              </p>
              <h2 className="font-display font-black text-[clamp(4.8rem,13vw,13rem)] uppercase leading-[0.8] tracking-[-0.025em] text-[#ECE8DC] select-none">
                BACK TO BACK
                <br />
                <span className="text-[#EFEE32]">2025 &amp; 2026</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#ECE8DC]/30 lg:pl-10 space-y-6">
              <p className="text-[20px] md:text-[24px] font-medium leading-[1.24] tracking-[-0.02em] text-[#ECE8DC]">
                9,336 all-time IPL runs, 9 centuries, 68 fifties, two Orange
                Caps (2016 &amp; 2024), and consecutive IPL titles in 2025 and
                2026 — striking at a career-best{" "}
                <strong className="text-[#EFEE32]">165.85</strong> in 2026 with
                an unbeaten 75* (42) in the final.
              </p>
              <Link
                href="/ipl"
                className="hairline-cta font-display font-black text-2xl md:text-3xl uppercase tracking-[0.12em] text-[#EFEE32] hover:text-white transition-colors"
              >
                Open IPL Monograph
              </Link>
            </div>
          </div>

          {/* Two Matted Championship Plates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-14 border-b border-[#ECE8DC]/25">
            {IPL_CHAMPIONSHIPS.map((champ) => (
              <div key={champ.year} className="space-y-4">
                <div className="vk-frame-yellow shadow-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#000000] editorial-grain">
                    <img
                      src={champ.imageUrl}
                      alt={`RCB IPL ${champ.year} Championship Trophy`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display font-black text-5xl md:text-6xl text-[#EFEE32] leading-none tabular-nums">
                    {champ.year} · {champ.label}
                  </span>
                  <span className="font-editorial italic text-sm text-[#ECE8DC]/90">
                    {champ.opponent}
                  </span>
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#EFEE32] tabular-nums">
                  {champ.statsLine}
                </p>
                <p className="text-base md:text-lg leading-snug text-[#ECE8DC]/95">
                  {champ.details}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive 19-Season IPL Run Visualizer (2008–2026) */}
          <div className="pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-editorial italic text-base text-[#EFEE32]">
                  Select any season bar (2008–2026)
                </p>
                <h3 className="font-display font-black text-4xl md:text-5xl uppercase leading-none mt-1">
                  19 Seasons · 9,336 All-Time IPL Runs
                </h3>
              </div>
              <div className="text-right tabular-nums">
                <span className="font-display font-black text-5xl text-[#EFEE32] leading-none">
                  {selectedSeason.year}: {formatIndianNumber(selectedSeason.runs)} Runs
                </span>
                <p className="text-xs uppercase tracking-[0.12em] text-[#ECE8DC]/85 mt-1">
                  Avg {selectedSeason.average.toFixed(2)} · SR{" "}
                  {selectedSeason.strikeRate.toFixed(2)} · {selectedSeason.hundreds}
                  x100 · {selectedSeason.fifties}x50
                </p>
              </div>
            </div>

            <div className="grid grid-cols-19 gap-1 sm:gap-2 items-end h-52 pb-2 border-b border-[#ECE8DC]/35">
              {IPL_SEASONS.map((s) => {
                const heightPct = Math.max(12, Math.round((s.runs / maxRuns) * 100));
                const isSelected = s.year === selectedSeason.year;
                return (
                  <button
                    key={s.year}
                    type="button"
                    onClick={() => setSelectedSeason(s)}
                    aria-label={`IPL ${s.year}: ${s.runs} runs`}
                    aria-pressed={isSelected}
                    className="group h-full flex flex-col justify-end items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EFEE32]"
                  >
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full transition-all duration-200 ${
                        isSelected
                          ? "bg-[#EFEE32] scale-x-105"
                          : s.champion
                            ? "bg-[#ECE8DC] opacity-95 group-hover:bg-[#EFEE32]"
                            : s.orangeCap
                              ? "bg-[#17376F] group-hover:bg-[#EFEE32]"
                              : "bg-[#ECE8DC]/55 group-hover:bg-[#ECE8DC]"
                      }`}
                    />
                    <span
                      className={`mt-2 text-[9px] sm:text-[10px] font-semibold tabular-nums ${
                        isSelected ? "text-[#EFEE32]" : "text-[#ECE8DC]/75"
                      }`}
                    >
                      {s.year.slice(2)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm md:text-base text-[#ECE8DC]/95 max-w-3xl">
              {selectedSeason.note}
            </p>
          </div>
        </div>
      </section>
      <TornEdgeDivider topColor="#E4332A" bottomColor="#ECE8DC" flip />

      {/* =================================================================
          TOP KNOCKS & TROPHY VAULT EXHIBITION (WARM CREAM)
      ================================================================= */}
      <section
        id="vault"
        data-nav-theme="light"
        className="relative bg-[#ECE8DC] text-[#000000] py-20 md:py-28"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10">
          {/* Signature Masterclasses Index — Hover Stadium Backdrop + Rising Cutout */}
          <div className="pb-20 border-b border-[#000000]/15">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="font-editorial italic font-semibold text-lg text-[#E4332A]">
                  Hover any knock to reveal the arena · Click for full archival dossier
                </p>
                <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.82] text-[#17376F] mt-1">
                  Signature Masterclasses
                </h2>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#17376F]">
                6 Defining Innings · 2012–2026
              </span>
            </div>

            <div className="flex flex-col gap-2 overflow-visible">
              {TOP_KNOCKS.map((knock) => {
                const isHovered = hoveredKnockId === knock.id;
                const isWin = knock.result === "Won";

                return (
                  <button
                    key={knock.id}
                    type="button"
                    onMouseEnter={() => setHoveredKnockId(knock.id)}
                    onMouseLeave={() =>
                      setHoveredKnockId((curr) =>
                        curr === knock.id ? null : curr,
                      )
                    }
                    onFocus={() => setHoveredKnockId(knock.id)}
                    onBlur={() =>
                      setHoveredKnockId((curr) =>
                        curr === knock.id ? null : curr,
                      )
                    }
                    onClick={() => setActiveKnock(knock)}
                    className={`relative w-full text-left bg-transparent border-b border-[#17376F]/15 rounded-xl transition-all duration-300 cursor-pointer overflow-visible focus-visible:outline-2 focus-visible:outline-[#17376F] ${
                      isHovered
                        ? "z-30 border-b-transparent shadow-[0_24px_60px_rgba(12,24,48,0.28)]"
                        : "z-10"
                    }`}
                  >
                    {/* Stadium Backdrop — transparent at rest, reveals stadium arena on hover */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 z-0 rounded-xl overflow-hidden pointer-events-none transition-opacity duration-400 ease-out ${
                        isHovered ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <div className="absolute inset-0 bg-[#080F1E]" />
                      <img
                        src={knock.bgUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out opacity-42 ${
                          isHovered ? "scale-105" : "scale-100"
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#060C18]/92 via-[#0A1426]/65 to-[#060C18]/85" />
                    </div>

                    {/* Foreground Row Content */}
                    <div className="relative z-10 flex flex-col">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-6 md:px-7">
                        <div className="flex items-center gap-5 md:gap-6">
                          {/* Vertical Accent Pill (Blue = Won, Crimson = Lost) */}
                          <div
                            className={`w-2.5 md:w-3 rounded-full shrink-0 transition-all duration-300 ${
                              isWin
                                ? isHovered
                                  ? "bg-[#3B82F6] h-20"
                                  : "bg-[#244A98] h-14 md:h-16"
                                : isHovered
                                  ? "bg-[#EF4444] h-20"
                                  : "bg-[#E4332A] h-14 md:h-16"
                            }`}
                          />

                          <div className="tabular-nums">
                            <h3
                              className={`font-display font-black text-4xl md:text-5xl leading-none tracking-tight transition-colors duration-300 ${
                                isHovered ? "text-[#FFFFFF]" : "text-[#0B1220]"
                              }`}
                            >
                              {knock.score}
                            </h3>
                            <p
                              className={`text-base md:text-lg font-semibold mt-1 transition-colors duration-300 ${getOpponentAccentClass(
                                knock.opponent,
                                isHovered,
                              )}`}
                            >
                              vs {knock.opponent}
                            </p>
                          </div>
                        </div>

                        {/* Far-Right Date & Venue Column */}
                        <div className="flex flex-col sm:items-end gap-1.5 sm:text-right shrink-0 z-20">
                          <div
                            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                              isHovered ? "text-[#ECE8DC]/85" : "text-[#57534E]"
                            }`}
                          >
                            <Calendar className="w-4 h-4 shrink-0 opacity-80" />
                            <span>{knock.date}</span>
                          </div>
                          <div
                            className={`inline-flex items-center gap-2 text-sm font-bold transition-colors duration-300 ${
                              isHovered ? "text-[#60A5FA]" : "text-[#244A98]"
                            }`}
                          >
                            <MapPin className="w-4 h-4 shrink-0" />
                            <span>{knock.venue}</span>
                          </div>
                        </div>
                      </div>

                      {/* Smoothly Expanding Innings Narrative on Hover */}
                      <motion.div
                        initial={false}
                        animate={
                          isHovered
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-7 pb-6 pt-0 md:pr-[390px] lg:pr-[460px]">
                          <p className="text-sm md:text-base leading-relaxed text-[#ECE8DC]/90 max-w-2xl">
                            {knock.details}
                          </p>
                        </div>
                      </motion.div>
                    </div>

                    {/* Background-Free Virat Cutout — hidden at rest, springs up from bottom at right on hover */}
                    <motion.img
                      src={knock.imageUrl}
                      alt={`Virat Kohli ${knock.score} vs ${knock.opponent}`}
                      referrerPolicy="no-referrer"
                      aria-hidden={!isHovered}
                      initial={false}
                      animate={
                        isHovered
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 76, scale: 0.72 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 22,
                        mass: 0.75,
                      }}
                      className="hidden md:block pointer-events-none select-none absolute right-56 lg:right-64 bottom-0 h-[255px] lg:h-[290px] w-auto max-w-[260px] object-contain object-bottom z-30 origin-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trophy Vault — Infinite Rotating Grayscale-to-Color Gallery */}
          <div id="trophies" className="pt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-editorial italic font-semibold text-lg text-[#E4332A]">
                  The Player Who Completed Cricket
                </p>
                <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.82] text-[#17376F] mt-1">
                  The Trophy Vault
                </h2>
              </div>
              <p className="text-sm text-[#57534E] max-w-sm">
                Hover any trophy to pause &amp; reveal in full color. Click any
                plate for full provenance.
              </p>
            </div>

            <div className="relative -mx-5 md:-mx-10 overflow-hidden py-8">
              {/* Soft Left & Right Edge Fades */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-28 z-20 bg-gradient-to-r from-[#ECE8DC] via-[#ECE8DC]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-28 z-20 bg-gradient-to-l from-[#ECE8DC] via-[#ECE8DC]/70 to-transparent"
              />

              <div className="animate-vk-trophy-scroll items-center">
                {[0, 1].map((copyIdx) => (
                  <div
                    key={copyIdx}
                    aria-hidden={copyIdx === 1}
                    className="flex items-center gap-6 pr-6 shrink-0"
                  >
                    {TROPHY_VAULT.map((trophy) => (
                      <button
                        key={`${copyIdx}-${trophy.id}`}
                        type="button"
                        tabIndex={copyIdx === 1 ? -1 : 0}
                        onClick={() => setActiveTrophy(trophy)}
                        className="group relative w-[275px] h-[380px] md:w-[345px] md:h-[455px] rounded-2xl overflow-hidden shrink-0 text-left cursor-pointer border border-[#17376F]/15 shadow-[0_18px_42px_rgba(12,24,48,0.16)] grayscale hover:grayscale-0 focus-visible:grayscale-0 hover:scale-[1.045] focus-visible:scale-[1.045] hover:z-30 hover:shadow-[0_28px_65px_rgba(12,24,48,0.32)] transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-[#17376F]"
                      >
                        <img
                          src={trophy.url}
                          alt={`${trophy.title} (${trophy.year})`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        {/* Subtle moody rest veil that lifts completely on hover */}
                        <div className="absolute inset-0 bg-black/22 group-hover:bg-transparent group-focus-visible:bg-transparent transition-colors duration-400" />

                        {/* Slide-up Frosted Caption Overlay (hidden at rest, appears on hover) */}
                        <div className="absolute inset-x-0 bottom-0 h-[56%] p-5 md:p-6 flex flex-col justify-end z-20 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-350 ease-out pointer-events-none">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/58 to-transparent backdrop-blur-[3px] -z-10 [mask-image:linear-gradient(to_top,black_55%,transparent_100%)]" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EFEE32] tabular-nums mb-1">
                            {trophy.year} · {trophy.editionCount}
                          </span>
                          <h3 className="text-white text-xl md:text-2xl font-bold leading-tight">
                            {trophy.title}
                          </h3>
                          <p className="text-white/80 text-xs md:text-sm leading-relaxed mt-2 line-clamp-3">
                            {trophy.summary}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Top Knocks & Trophy Provenance */}
      <AnimatePresence>
        {(activeKnock || activeTrophy) && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveKnock(null);
              setActiveTrophy(null);
            }}
            className="fixed inset-0 z-[95] bg-[#000000]/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#ECE8DC] text-[#000000] vk-frame-red !p-0 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveKnock(null);
                  setActiveTrophy(null);
                }}
                aria-label="Close dossier modal"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#17376F] text-[#ECE8DC] hover:bg-[#E4332A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {activeKnock && (
                <div>
                  <div className="relative h-64 sm:h-80 bg-[#080F1E] overflow-hidden">
                    <img
                      src={activeKnock.bgUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060C18]/92 via-[#081226]/45 to-transparent" />
                    <img
                      src={activeKnock.imageUrl}
                      alt={`${activeKnock.score} ${activeKnock.opponent}`}
                      referrerPolicy="no-referrer"
                      className="absolute right-6 bottom-0 h-[92%] w-auto object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] pointer-events-none"
                    />
                    <div className="absolute bottom-5 left-6 right-44 text-[#ECE8DC] z-10">
                      <div className="font-editorial italic text-sm text-[#EFEE32]">
                        {activeKnock.format} · {activeKnock.date} ·{" "}
                        {activeKnock.venue}
                      </div>
                      <div className="font-display font-black text-5xl sm:text-6xl uppercase leading-none mt-1 tabular-nums">
                        {activeKnock.score} {activeKnock.opponent}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <h3 className="font-display font-black text-3xl uppercase text-[#17376F]">
                      {activeKnock.headline}
                    </h3>
                    <p className="text-lg leading-relaxed text-[#000000]/90">
                      {activeKnock.details}
                    </p>
                    <div className="pt-4 border-t border-[#000000]/15 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#17376F]">
                      <span>Match Result: {activeKnock.result}</span>
                      <span>Virat Kohli Chronicle</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTrophy && (
                <div>
                  <div className="relative h-64 sm:h-80 bg-[#17376F] overflow-hidden">
                    <img
                      src={activeTrophy.url}
                      alt={`${activeTrophy.title} (${activeTrophy.year})`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 text-[#ECE8DC]">
                      <div className="font-editorial italic text-sm text-[#EFEE32]">
                        {activeTrophy.year} · {activeTrophy.editionCount}
                      </div>
                      <div className="font-display font-black text-5xl uppercase leading-none mt-1">
                        {activeTrophy.title}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="text-xs font-semibold uppercase tracking-widest text-[#E4332A]">
                      {activeTrophy.venueOrOpponent}
                    </div>
                    <p className="text-lg leading-relaxed text-[#000000]/90">
                      {activeTrophy.summary}
                    </p>
                    <p className="text-sm font-editorial italic text-[#17376F] pt-2 border-t border-[#000000]/15">
                      Kohli&apos;s Role: {activeTrophy.kohliRole}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
