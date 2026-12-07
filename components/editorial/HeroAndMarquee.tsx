"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { CAREER_LAST_UPDATED } from "../../data/kohli_chronicle";

export function HeroAndMarquee() {
  const heroRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: revealProgressRaw } = useScroll({
    target: revealRef,
    offset: ["start start", "end end"],
  });

  const revealProgress = useSpring(revealProgressRaw, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const headlineY = useTransform(heroProgress, [0, 1], [0, 130]);
  const cloudY = useTransform(heroProgress, [0, 1], [0, -70]);
  const cloudScale = useTransform(heroProgress, [0, 1], [1, 1.08]);

  // Smooth counter-motion choreography across the sticky runway:
  // Start (0): VIRAT KOHLI sits clearly on the right, portrait sits clearly on the left.
  // End (0.85 -> 1.0): VIRAT KOHLI settles cleanly inside the left side, portrait settles cleanly on the right side.
  const textX = useTransform(revealProgress, [0, 0.85, 1], ["92%", "0%", "0%"]);
  const portraitX = useTransform(
    revealProgress,
    [0, 0.85, 1],
    ["-150%", "0%", "0%"],
  );
  const portraitScale = useTransform(revealProgress, [0, 0.85, 1], [0.92, 1, 1]);
  const portraitRotate = useTransform(
    revealProgress,
    [0, 0.5, 0.85, 1],
    [-2, -0.5, 0, 0],
  );
  const metaOpacity = useTransform(revealProgress, [0.45, 0.82, 1], [0, 1, 1]);
  const metaY = useTransform(revealProgress, [0.45, 0.82, 1], [20, 0, 0]);

  return (
    <>
      {/* =================================================================
          BAND 1: PURE COBALT POSTER HERO (mirrors daddyyankee.com LA POSTAL)
      ================================================================= */}
      <section
        ref={heroRef}
        id="hero"
        data-nav-theme="dark"
        className="relative h-screen min-h-[700px] max-h-[1120px] bg-[#3465A7] text-[#ECE8DC] overflow-hidden flex flex-col items-center justify-between pt-20"
      >
        {/* Top Monumental Display Lockup centered horizontally with italic serif date tucked top-left */}
        <motion.div
          style={{ y: headlineY }}
          className="relative z-20 w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-4 md:pt-8"
        >
          <p className="font-editorial italic font-semibold text-sm sm:text-base lg:text-[20px] text-[#EFEE32] text-center md:text-left md:absolute md:left-6 lg:left-10 md:top-10 lg:top-11 mb-1 md:mb-0">
            {CAREER_LAST_UPDATED}
          </p>

          <div className="relative flex flex-col items-center justify-center w-full">
            <h1 className="font-display font-black text-[clamp(4.2rem,13.6vw,15.5rem)] uppercase leading-[0.8] tracking-[-0.025em] text-[#EFEE32] text-center md:whitespace-nowrap select-none drop-shadow-[0_6px_28px_rgba(23,55,111,0.35)]">
              VIRAT KOHLI
            </h1>
          </div>
        </motion.div>

        {/* Atmospheric Floating Cloud & Energy Composition rising cleanly from bottom center */}
        <motion.div
          style={{ y: cloudY, scale: cloudScale }}
          className="relative z-10 -mt-4 md:-mt-8 w-full max-w-[980px] flex-1 min-h-[340px] flex items-end justify-center px-4"
        >
          <div className="relative w-full h-full overflow-hidden [mask-image:radial-gradient(ellipse_62%_78%_at_50%_65%,black_42%,transparent_94%)]">
            <img
              src="/editorial/hero-cloud.jpg"
              alt="Atmospheric stadium sky and crimson energy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_68%] scale-[2.05]"
            />
          </div>

          {/* Centered Crimson —— EXPLORE —— CTA + High-Contrast Career Line */}
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pt-10 px-4">
            <a
              href="#history-intro"
              className="hairline-cta font-display font-black text-2xl md:text-3xl uppercase tracking-[0.14em] text-[#E4332A] bg-[#ECE8DC] px-5 py-2 shadow-[0_14px_35px_rgba(23,55,111,0.3)] hover:bg-[#EFEE32] hover:text-[#17376F] transition-colors"
            >
              Explore
            </a>
            <p className="mt-4 bg-[#17376F]/90 px-4 py-1.5 text-[11px] md:text-xs font-semibold uppercase tracking-[0.16em] text-[#ECE8DC] tabular-nums">
              28,601 Int&apos;l Runs · 86 Centuries · 9,336 IPL Runs · 2x IPL Champion
            </p>
          </div>
        </motion.div>
      </section>

      {/* =================================================================
          BAND 2: COUNTER-MOTION SPLIT REVEAL — VIRAT KOHLI (R→L) + PORTRAIT (L→R)
      ================================================================= */}
      <section
        ref={revealRef}
        id="marquee-reveal"
        data-nav-theme="light"
        className="relative bg-[#ECE8DC] text-[#000000] md:h-[225vh]"
      >
        <div className="md:sticky md:top-0 md:h-screen w-full overflow-hidden flex items-center py-24 md:py-0 md:pt-[72px]">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-8">
            {/* LEFT FINAL POSITION: Big Crimson Display Typography (glides Right -> Left) */}
            <motion.div
              style={isDesktop ? { x: textX } : undefined}
              className="md:col-span-7 relative z-10 flex flex-col items-start will-change-transform"
            >
              <motion.p
                style={isDesktop ? { opacity: metaOpacity, y: metaY } : undefined}
                className="font-editorial italic font-semibold text-lg md:text-2xl text-[#17376F] mb-3"
              >
                No. 18 · Chase Master · Modern Icon
              </motion.p>

              <h2 className="font-display font-black text-[clamp(4.6rem,11.6vw,12.4rem)] uppercase leading-[0.82] tracking-[-0.025em] text-[#E4332A] select-none">
                VIRAT
                <br />
                KOHLI
              </h2>

              <motion.div
                style={isDesktop ? { opacity: metaOpacity, y: metaY } : undefined}
                className="mt-6 pt-5 border-t border-[#17376F]/25 max-w-lg space-y-2"
              >
                <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.16em] text-[#17376F]">
                  King 18 · 55 ODI Centuries · 28,601 International Runs
                </p>
                <p className="text-base md:text-lg leading-relaxed text-[#000000]/80">
                  Eighteen years under floodlights, turning impossible targets
                  and high-stakes finals into signature moments of modern
                  cricket.
                </p>
              </motion.div>
            </motion.div>

            {/* RIGHT FINAL POSITION: Single AI Editorial Portrait (glides Left -> Right) */}
            <motion.div
              style={
                isDesktop
                  ? {
                      x: portraitX,
                      scale: portraitScale,
                      rotate: portraitRotate,
                    }
                  : undefined
              }
              className="md:col-span-5 relative z-20 flex justify-center md:justify-end will-change-transform"
            >
              <div className="w-full max-w-[440px] aspect-[3/4] max-h-[70vh] vk-frame-red shadow-[0_30px_80px_rgba(23,55,111,0.2)]">
                <div className="relative w-full h-full overflow-hidden bg-[#17376F]">
                  <img
                    src="/editorial/virat-twilight-portrait.jpg"
                    alt="Virat Kohli silhouette in cobalt blue kit gazing out over a floodlit twilight stadium"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ECE8DC] bg-[#17376F]/90 px-3 py-1.5 backdrop-blur-xs">
                    <span>55 ODI Centuries · World Record</span>
                    <span className="text-[#EFEE32]">2008 — 2026</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
