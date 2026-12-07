"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle bottom-right circular ambient stadium pulse audio toggle,
 * mirroring daddyyankee.com's circular bottom-right sound control.
 * Synthesizes warm low-pass filtered ambient drone using Web Audio API.
 */
export function StadiumPulseButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = () => {
    if (typeof window === "undefined") return;

    if (!isPlaying) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        // Warm stadium chord pad (D2 + A2 + F#3 low-pass filtered)
        const freqs = [73.42, 110.0, 146.83];
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 340;
        filter.connect(master);

        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx === 0 ? "sine" : "triangle";
          osc.frequency.value = f;
          const oscGain = ctx.createGain();
          oscGain.gain.value = idx === 0 ? 0.45 : 0.18;
          osc.connect(oscGain);
          oscGain.connect(filter);
          osc.start();
        });

        ctxRef.current = ctx;
        gainRef.current = master;
      }

      if (ctxRef.current.state === "suspended") {
        ctxRef.current.resume().catch(() => {});
      }
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.08,
          ctxRef.current.currentTime + 0.6,
        );
      }
      setIsPlaying(true);
    } else {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          ctxRef.current.currentTime + 0.4,
        );
      }
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
      aria-pressed={isPlaying}
      className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#1C3A72] text-[#ECE8DC] border border-[#ECE8DC]/25 shadow-lg flex items-center justify-center hover:bg-[#E4332A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EC28]"
    >
      <span className="flex items-center gap-[3px] h-4" aria-hidden="true">
        <span
          className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
            isPlaying ? "h-2.5 animate-pulse" : "h-1.5 opacity-60"
          }`}
        />
        <span
          className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
            isPlaying ? "h-4 animate-pulse" : "h-2.5 opacity-60"
          }`}
        />
        <span
          className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
            isPlaying ? "h-3 animate-pulse" : "h-1.5 opacity-60"
          }`}
        />
        <span
          className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
            isPlaying ? "h-2 animate-pulse" : "h-1 opacity-60"
          }`}
        />
      </span>
    </button>
  );
}
