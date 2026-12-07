"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import {
  TOP_KNOCKS,
  TROPHY_VAULT,
  type TopKnock,
  type TrophyRecord,
} from "../../data/kohli_chronicle";

export function KnocksAndTrophiesSection() {
  const [selectedKnock, setSelectedKnock] = useState<TopKnock | null>(null);
  const [selectedTrophy, setSelectedTrophy] = useState<TrophyRecord | null>(
    null,
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedKnock(null);
        setSelectedTrophy(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* PART 1: ICC RECOGNITION & TOP KNOCKS (Royal Blue #244A98) */}
      <section id="knocks" className="relative bg-[#244A98] text-[#ECE8DC]">
        {/* Monumental Recognition Callout (echoing DY NAMED 100 MOST INFLUENTIAL PEOPLE by TIME) */}
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-20 pb-16 border-b border-[#ECE8DC]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-5">
              <p className="font-editorial italic text-lg text-[#E8EC28] mb-2">
                ( International Cricket Council )
              </p>
              <div className="font-display font-black text-[clamp(4.5rem,11vw,9.5rem)] uppercase leading-[0.84] text-white">
                VK
                <br />
                NAMED
                <br />
                <span className="text-[#E8EC28]">10x</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display font-black text-[clamp(3.2rem,7.2vw,6.8rem)] uppercase leading-[0.86] text-[#ECE8DC]">
                ICC AWARD WINNER &amp; CRICKETER OF THE DECADE
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-3">
                <div className="font-editorial italic text-xl text-[#E8EC28] shrink-0">
                  Sir Garfield Sobers · 2011–2020
                </div>
                <p className="text-base text-[#ECE8DC]/85 leading-relaxed max-w-xl">
                  The most decorated individual winner in ICC history — four ODI
                  Player of the Year crowns, two Sir Garfield Sobers Trophies,
                  and a record three T20 World Cup Player of the Tournament
                  honours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Top Knocks Editorial Ledger */}
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#ECE8DC]/20">
            <div>
              <p className="font-editorial italic text-base text-[#E8EC28]">
                Click any innings to open full match dossier
              </p>
              <h3 className="font-display font-black text-5xl md:text-7xl uppercase leading-[0.88]">
                Signature Masterclasses
              </h3>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ECE8DC]/70">
              6 Defining Innings · 2012–2026
            </span>
          </div>

          <div className="divide-y divide-[#ECE8DC]/15">
            {TOP_KNOCKS.map((knock, idx) => (
              <button
                key={knock.id}
                type="button"
                onClick={() => setSelectedKnock(knock)}
                className="group w-full py-7 text-left grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-[#ECE8DC]/8 px-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8EC28]"
              >
                <div className="md:col-span-2 flex items-baseline gap-3 tabular-nums">
                  <span className="font-editorial italic text-sm text-[#E8EC28]">
                    0{idx + 1}.
                  </span>
                  <span className="font-display font-black text-4xl text-[#ECE8DC]">
                    {knock.year}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <div className="font-display font-black text-4xl md:text-5xl text-[#E8EC28] leading-none tabular-nums">
                    {knock.score}
                  </div>
                  <div className="text-xs text-[#ECE8DC]/75 mt-1">
                    {knock.format} · vs {knock.opponent}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="font-editorial italic text-xl text-white group-hover:text-[#E8EC28] transition-colors">
                    {knock.headline}
                  </div>
                  <div className="text-xs text-[#ECE8DC]/70 mt-1">
                    {knock.venue} · {knock.date} · Result: {knock.result}
                  </div>
                </div>

                <div className="md:col-span-2 flex items-center justify-end gap-4">
                  <div className="hidden sm:block w-20 h-12 bg-[#162E63] overflow-hidden shrink-0">
                    <img
                      src={knock.imageUrl}
                      alt={`${knock.score} vs ${knock.opponent}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#ECE8DC] group-hover:text-[#E8EC28]">
                    <span>Read</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PART 2: MUSEUM TROPHY VAULT (Archival Cream #ECE8DC) */}
      <section id="trophies" className="relative bg-[#ECE8DC] text-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0A0A0A]/15">
            <div>
              <p className="font-editorial italic text-base text-[#E4332A] mb-1">
                The Player Who Completed Cricket
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl uppercase leading-[0.86] tracking-tight">
                The Trophy Vault
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#57534E] max-w-md leading-relaxed">
              Every major ICC trophy and back-to-back IPL championships — click
              any exhibition plate to view full provenance.
            </p>
          </div>

          {/* 3-Column Museum Accession Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-12">
            {TROPHY_VAULT.map((trophy, idx) => (
              <button
                key={trophy.id}
                type="button"
                onClick={() => setSelectedTrophy(trophy)}
                className="group text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#244A98]"
              >
                <div className="relative aspect-[4/3] w-full bg-[#1C3A72] overflow-hidden editorial-grain mb-4">
                  <img
                    src={trophy.url}
                    alt={`${trophy.title} (${trophy.year})`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-[#57534E] pb-2 border-b border-[#0A0A0A]/15 tabular-nums">
                  <span>Plate 0{idx + 1} · {trophy.year}</span>
                  <span className="text-[#E4332A] font-semibold">
                    {trophy.editionCount}
                  </span>
                </div>

                <h3 className="font-display font-black text-3xl md:text-4xl uppercase leading-none mt-3 group-hover:text-[#244A98] transition-colors">
                  {trophy.title}
                </h3>
                <p className="font-editorial italic text-sm text-[#57534E] mt-1">
                  {trophy.venueOrOpponent}
                </p>
                <p className="text-sm text-[#0A0A0A]/80 leading-relaxed mt-3 line-clamp-3">
                  {trophy.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal — Top Knock Dossier */}
      <AnimatePresence>
        {selectedKnock && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedKnock.score} vs ${selectedKnock.opponent}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedKnock(null)}
            className="fixed inset-0 z-[80] bg-[#0A0A0A]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#ECE8DC] text-[#0A0A0A] overflow-hidden shadow-2xl"
            >
              <div className="relative h-64 md:h-80 bg-[#244A98] overflow-hidden">
                <img
                  src={selectedKnock.bgUrl}
                  alt={selectedKnock.venue}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedKnock(null)}
                  aria-label="Close match dossier"
                  className="absolute top-4 right-4 w-10 h-10 bg-[#ECE8DC] text-[#0A0A0A] hover:bg-[#E8EC28] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-[#ECE8DC]">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E8EC28]">
                    {selectedKnock.format} · {selectedKnock.venue} ·{" "}
                    {selectedKnock.date}
                  </div>
                  <div className="font-display font-black text-5xl md:text-7xl uppercase leading-none mt-1">
                    {selectedKnock.score} vs {selectedKnock.opponent}
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8">
                  <h4 className="font-editorial italic text-2xl md:text-3xl text-[#244A98] mb-3">
                    {selectedKnock.headline}
                  </h4>
                  <p className="text-base text-[#0A0A0A]/85 leading-relaxed">
                    {selectedKnock.details}
                  </p>
                </div>
                <div className="md:col-span-4 aspect-square bg-[#244A98] overflow-hidden">
                  <img
                    src={selectedKnock.imageUrl}
                    alt={`Virat Kohli ${selectedKnock.score}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal — Trophy Museum Plate */}
      <AnimatePresence>
        {selectedTrophy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedTrophy.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTrophy(null)}
            className="fixed inset-0 z-[80] bg-[#0A0A0A]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#ECE8DC] text-[#0A0A0A] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedTrophy(null)}
                aria-label="Close trophy detail"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#ECE8DC] text-[#0A0A0A] hover:bg-[#E8EC28] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 aspect-[4/3] md:aspect-auto bg-[#244A98]">
                  <img
                    src={selectedTrophy.url}
                    alt={selectedTrophy.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-6 p-7 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E4332A]">
                      {selectedTrophy.year} · {selectedTrophy.editionCount}
                    </div>
                    <h4 className="font-display font-black text-4xl md:text-5xl uppercase leading-none mt-2">
                      {selectedTrophy.title}
                    </h4>
                    <p className="font-editorial italic text-base text-[#57534E] mt-1">
                      {selectedTrophy.venueOrOpponent}
                    </p>
                    <p className="text-sm md:text-base text-[#0A0A0A]/85 leading-relaxed mt-5">
                      {selectedTrophy.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#0A0A0A]/15 text-xs font-semibold text-[#244A98]">
                    Kohli&apos;s Impact: {selectedTrophy.kohliRole}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
