"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { VkMonogram } from "./VkMonogram";

const DRAWER_CHAPTERS = [
  { num: "01", label: "Foundation (2008–2013)", href: "/#foundations" },
  { num: "02", label: "Dominance (2014–2021)", href: "/#dominance" },
  { num: "03", label: "Immortality (2022–2026)", href: "/#immortality" },
  { num: "04", label: "Chase Master & Peak #1", href: "/#chase-master" },
  { num: "05", label: "Career Statistics Ledger", href: "/#ledger" },
  { num: "06", label: "Top Knocks & Trophy Vault", href: "/#vault" },
  { num: "07", label: "IPL Dynasty (9,336 Runs)", href: "/ipl" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isIplPage = pathname === "/ipl";
  const [menuOpen, setMenuOpen] = useState(false);
  const [navTheme, setNavTheme] = useState<"light" | "dark">("dark");
  const [isScrolled, setIsScrolled] = useState(false);

  // Adapt navbar surface & ink color dynamically based on scroll position and active band
  useEffect(() => {
    const updateTheme = () => {
      setIsScrolled(window.scrollY > 24);
      const probeY = 48;
      const themedBands = document.querySelectorAll<HTMLElement>(
        "[data-nav-theme]",
      );
      for (const band of themedBands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const t = band.getAttribute("data-nav-theme");
          if (t === "light" || t === "dark") {
            setNavTheme(t);
          }
          return;
        }
      }
      setNavTheme("dark");
    };

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const headerSurface =
    navTheme === "light"
      ? "bg-[#ECE8DC]/95 backdrop-blur-md border-b border-[#17376F]/20 shadow-[0_6px_24px_rgba(23,55,111,0.12)]"
      : isScrolled
        ? "bg-[#17376F]/95 backdrop-blur-md border-b border-[#ECE8DC]/20 shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
        : isIplPage
          ? "bg-[#A82019]/88 backdrop-blur-md border-b border-[#ECE8DC]/20 shadow-[0_4px_20px_rgba(0,0,0,0.18)]"
          : "bg-[#17376F]/82 backdrop-blur-md border-b border-[#ECE8DC]/20 shadow-[0_4px_20px_rgba(12,26,56,0.2)]";

  const textTone =
    navTheme === "light" ? "text-[#17376F]" : "text-[#ECE8DC]";
  const mutedTone =
    navTheme === "light" ? "text-[#17376F]/65" : "text-[#ECE8DC]/70";
  const activeTone =
    navTheme === "light" ? "text-[#E4332A]" : "text-[#EFEE32]";
  const hoverTone =
    navTheme === "light" ? "hover:text-[#E4332A]" : "hover:text-[#EFEE32]";

  return (
    <>
      {/* High-Contrast Adaptive 5-Point Fixed Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[72px] transition-all duration-300 ${headerSurface} ${textTone}`}
      >
        <div className="max-w-[1600px] mx-auto h-full px-5 md:px-10 grid grid-cols-3 md:grid-cols-5 items-center text-[13px] md:text-[15px] font-semibold uppercase tracking-[0.03em]">
          {/* Point 1 (Far Left) */}
          <div className="flex items-center justify-start">
            <Link
              href="/ipl"
              className={`transition-colors whitespace-nowrap ${hoverTone} ${
                isIplPage
                  ? `${activeTone} underline underline-offset-4 decoration-2`
                  : ""
              }`}
            >
              IPL Legacy
            </Link>
          </div>

          {/* Point 2 (Mid Left — Desktop) */}
          <div className="hidden md:flex items-center justify-center">
            <Link
              href="/#ledger"
              className={`transition-colors whitespace-nowrap ${hoverTone}`}
            >
              Career Stats
            </Link>
          </div>

          {/* Point 3 (Dead Center Angular VK Monogram) */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="Virat Kohli Chronicle, back to top"
              className={`transition-transform duration-300 hover:scale-110 ${hoverTone}`}
            >
              <VkMonogram className="w-10 h-8 md:w-12 md:h-9" />
            </Link>
          </div>

          {/* Point 4 (Mid Right — INTL / IPL Switcher) */}
          <div className="hidden md:flex items-center justify-center gap-1.5">
            <Link
              href="/"
              className={`transition-colors ${
                !isIplPage
                  ? `${activeTone} font-bold underline underline-offset-4 decoration-2`
                  : mutedTone
              } ${hoverTone}`}
            >
              INTL
            </Link>
            <span className={mutedTone} aria-hidden="true">
              /
            </span>
            <Link
              href="/ipl"
              className={`transition-colors ${
                isIplPage
                  ? `${activeTone} font-bold underline underline-offset-4 decoration-2`
                  : mutedTone
              } ${hoverTone}`}
            >
              IPL
            </Link>
          </div>

          {/* Point 5 (Far Right — Menu trigger) */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="vk-chapter-drawer"
              className={`px-3 py-1.5 border transition-colors cursor-pointer uppercase ${
                navTheme === "light"
                  ? "border-[#17376F]/30 hover:border-[#E4332A] hover:text-[#E4332A]"
                  : "border-[#ECE8DC]/35 hover:border-[#EFEE32] hover:text-[#EFEE32]"
              }`}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Royal Blue Editorial Chapter Index Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="vk-chapter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Chapter Index Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] bg-[#244A98] text-[#ECE8DC] flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#ECE8DC]/20 pb-5">
              <div className="flex items-center gap-3">
                <VkMonogram className="w-10 h-8 text-[#EFEE32]" />
                <span className="font-editorial italic text-lg text-[#ECE8DC]">
                  The Virat Kohli Chronicle · December 2026
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-[#ECE8DC] hover:text-[#EFEE32] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-auto py-8 max-w-5xl">
              <p className="font-editorial italic text-base text-[#EFEE32] mb-5">
                Chapter Index
              </p>
              <ul className="divide-y divide-[#ECE8DC]/20 border-y border-[#ECE8DC]/20">
                {DRAWER_CHAPTERS.map((item) => (
                  <li key={item.num}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between py-3.5 md:py-4 hover:pl-3 transition-all"
                    >
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-editorial italic text-base text-[#EFEE32]">
                          {item.num}.
                        </span>
                        <span className="font-display font-black text-3xl md:text-6xl uppercase tracking-tight text-[#ECE8DC] group-hover:text-[#EFEE32] transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-6 h-6 text-[#ECE8DC]/60 group-hover:text-[#EFEE32] shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#ECE8DC]/20 pt-5 tabular-nums">
              <div>
                <div className="font-display font-black text-3xl text-[#EFEE32]">
                  28,601
                </div>
                <div className="text-xs uppercase tracking-wider text-[#ECE8DC]/80 mt-1">
                  International Runs
                </div>
              </div>
              <div>
                <div className="font-display font-black text-3xl text-[#EFEE32]">
                  86 / 55
                </div>
                <div className="text-xs uppercase tracking-wider text-[#ECE8DC]/80 mt-1">
                  Int&apos;l / ODI Centuries
                </div>
              </div>
              <div>
                <div className="font-display font-black text-3xl text-[#EFEE32]">
                  9,336
                </div>
                <div className="text-xs uppercase tracking-wider text-[#ECE8DC]/80 mt-1">
                  All-Time IPL Runs
                </div>
              </div>
              <div>
                <div className="font-display font-black text-3xl text-[#EFEE32]">
                  2025 &amp; 2026
                </div>
                <div className="text-xs uppercase tracking-wider text-[#ECE8DC]/80 mt-1">
                  Back-to-Back IPL Titles
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
