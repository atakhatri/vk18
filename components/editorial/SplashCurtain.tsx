"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VkMonogram } from "./VkMonogram";

const SESSION_KEY = "vk18_entered_chronicle";

interface SplashCurtainProps {
  onEntered?: () => void;
}

export function SplashCurtain({ onEntered }: SplashCurtainProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const alreadyEntered = sessionStorage.getItem(SESSION_KEY) === "1";
      if (alreadyEntered) {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage access errors in restricted iframes
    }

    setVisible(true);
    let current = 12;
    const timer = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 19) + 12);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(timer);
        setReady(true);
      }
    }, 85);

    return () => window.clearInterval(timer);
  }, []);

  const handleEnter = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onEntered?.();
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Enter Virat Kohli Chronicle"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[90] bg-[#3465A7] overflow-hidden flex items-center justify-center"
        >
          {/* Massive Full-Viewport Cream Angular VK Monogram */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-4"
          >
            <VkMonogram className="w-[92vw] max-w-[1320px] h-auto text-[#ECE8DC]" />
          </div>

          {/* Centered Editorial Portrait Layering over the Cream Monogram */}
          <motion.div
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 -mt-12 w-[72vw] max-w-[460px] h-[66vh] max-h-[580px] flex items-end justify-center overflow-hidden shadow-[0_40px_100px_rgba(12,28,62,0.55)] vk-frame-cream"
          >
            <div className="relative w-full h-full overflow-hidden bg-[#0E1E3F]">
              <img
                src="/virat2022.jpg"
                alt="Virat Kohli portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-left-top scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Bottom Centered Progress / —— ENTER —— Trigger */}
          <div className="absolute inset-x-0 bottom-7 md:bottom-10 z-20 flex flex-col items-center justify-center gap-2">
            {!ready ? (
              <div className="hairline-cta font-display font-black text-3xl md:text-4xl uppercase tracking-[0.14em] text-[#EFEE32] tabular-nums">
                {progress}%
              </div>
            ) : (
              <motion.button
                type="button"
                onClick={handleEnter}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="hairline-cta font-display font-black text-3xl md:text-4xl uppercase tracking-[0.16em] text-[#EFEE32] hover:text-white transition-colors cursor-pointer"
              >
                ENTER
              </motion.button>
            )}
            <span className="font-editorial italic text-xs md:text-sm text-[#ECE8DC]/85">
              Virat Kohli · International &amp; IPL Monograph (2008–2026)
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
