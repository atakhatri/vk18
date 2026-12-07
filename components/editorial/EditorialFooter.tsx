"use client";

import Link from "next/link";
import { VkMonogram } from "./VkMonogram";
import { CAREER_LAST_UPDATED } from "../../data/kohli_chronicle";

/**
 * Closing THE / NEXT / ERA stacked poster + full-bleed atmospheric dusk footer
 * with wide-tracked underlined italic wordmark mirroring dy-live-8-footer.png.
 */
export function EditorialFooter() {
  return (
    <footer>
      {/* Stacked THE / NEXT / ERA Poster Spread on Cream */}
      <section
        data-nav-theme="light"
        className="relative bg-[#ECE8DC] text-[#17376F] py-20 md:py-28 border-t border-[#000000]/15"
      >
        <div className="max-w-[1540px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6 font-display font-black text-[clamp(5.8rem,15vw,15rem)] uppercase leading-[0.78] tracking-[-0.03em] text-[#17376F] select-none">
            <div>THE</div>
            <div>NEXT</div>
            <div>ERA</div>
          </div>

          <div className="lg:col-span-6 space-y-6 pb-2">
            <p className="font-editorial italic font-semibold text-xl text-[#E4332A]">
              {CAREER_LAST_UPDATED} · ODI Active · 2x IPL Champion
            </p>
            <p className="text-[22px] sm:text-[26px] md:text-[29px] font-medium leading-[1.24] tracking-[-0.02em] text-[#000000] max-w-xl">
              “I don&apos;t play for records. I play to win matches for my
              country.” With 55 ODI centuries, 28,601 international runs, and
              consecutive IPL titles in 2025 and 2026, Virat Kohli&apos;s
              white-ball chapter keeps redefining the ceiling of modern cricket.
            </p>
            <div className="pt-2">
              <Link
                href="/ipl"
                className="hairline-cta font-display font-black text-2xl md:text-3xl uppercase tracking-[0.14em] text-[#E4332A] hover:text-[#17376F] transition-colors"
              >
                Explore IPL Dynasty
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheric Stadium Dusk Grounded Footer (mirrors dy-live-8-footer.png) */}
      <section
        data-nav-theme="dark"
        className="relative bg-[#172848] text-[#ECE8DC] overflow-hidden"
      >
        {/* Top Cinematic Stadium Backdrop melting smoothly into warm editorial tone */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src="/editorial/stadium-dusk.jpg"
            alt="Cricket stadium glowing under floodlights at dusk"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#172848]/45 to-[#172848]" />
        </div>

        {/* Center Monogram + Editorial Callout + Quick Links */}
        <div className="max-w-[1540px] mx-auto px-5 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-3 flex items-center">
            <Link
              href="/#hero"
              aria-label="Back to top"
              className="text-[#ECE8DC] hover:text-[#EFEE32] transition-colors"
            >
              <VkMonogram className="w-12 h-10" />
            </Link>
          </div>

          <div className="md:col-span-6 text-center">
            <p className="text-xl sm:text-2xl font-medium leading-snug text-[#ECE8DC]">
              Explore every century, chase, and championship season.
            </p>
            <div className="mt-4">
              <Link
                href="/#ledger"
                className="hairline-cta font-display font-black text-2xl uppercase tracking-[0.14em] text-[#EFEE32] hover:text-white transition-colors"
              >
                Career Ledger
              </Link>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-wrap md:justify-end gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#ECE8DC]/85">
            <Link href="/#foundations" className="hover:text-[#EFEE32]">
              Foundation
            </Link>
            <Link href="/#dominance" className="hover:text-[#EFEE32]">
              Dominance
            </Link>
            <Link href="/#immortality" className="hover:text-[#EFEE32]">
              Immortality
            </Link>
            <Link href="/ipl" className="hover:text-[#EFEE32]">
              IPL
            </Link>
          </div>
        </div>

        {/* Bottom Wide-Tracked Italic Wordmark & Provenance Bar */}
        <div className="max-w-[1540px] mx-auto px-5 md:px-10 pb-10 pt-6 border-t border-[#ECE8DC]/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-editorial italic font-semibold text-base sm:text-lg tracking-[0.36em] uppercase text-[#ECE8DC] border-b border-[#ECE8DC]/60 pb-1">
            VIRAT KOHLI
          </span>
          <span className="text-xs text-[#ECE8DC]/75 text-center md:text-right tabular-nums">
            International &amp; IPL Data Verified {CAREER_LAST_UPDATED} · 28,601
            Int&apos;l Runs · 86 Int&apos;l 100s · 9,336 IPL Runs
          </span>
        </div>
      </section>
    </footer>
  );
}
