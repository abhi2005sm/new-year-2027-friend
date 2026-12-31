"use client";

import React from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";

interface SceneFinaleProps {
  name: string;
  year: string;
  finaleLine: string;
  from: string;
  onLaunchFirework: (xPx?: number, yPx?: number) => void;
  onReplay: () => void;
}

const SKY_LANTERNS = [
  { left: "4%", size: 34, duration: 13, delay: 0 },
  { left: "16%", size: 24, duration: 16, delay: 3.5 },
  { right: "5%", size: 36, duration: 14, delay: 1.8 },
  { right: "18%", size: 26, duration: 17, delay: 5.2 },
  { left: "9%", size: 22, duration: 18, delay: 7.4 },
  { right: "11%", size: 24, duration: 15, delay: 8.6 },
];

export default function SceneFinale({
  name,
  year,
  finaleLine,
  from,
  onLaunchFirework,
  onReplay,
}: SceneFinaleProps) {
  return (
    <div
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        onLaunchFirework(e.clientX, e.clientY);
      }}
      className="relative z-20 flex min-h-dvh w-full cursor-pointer flex-col items-center justify-between px-5 pt-20 pb-10"
    >
      {/* Floating warm sky lanterns tucked along outer left/right lanes so center text is always pristine */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {SKY_LANTERNS.map((l, idx) => (
          <motion.div
            key={idx}
            style={{
              left: l.left,
              right: l.right,
              bottom: -70,
            }}
            animate={{
              y: [0, -960],
              x: [0, idx % 2 === 0 ? 14 : -14, 0],
              opacity: [0, 0.92, 0.85, 0],
            }}
            transition={{
              y: {
                duration: l.duration,
                repeat: Infinity,
                delay: l.delay,
                ease: "linear",
              },
              x: {
                duration: l.duration * 0.6,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              },
              opacity: {
                duration: l.duration,
                repeat: Infinity,
                delay: l.delay,
                times: [0, 0.14, 0.82, 1],
              },
            }}
            className="absolute"
          >
            <svg
              width={l.size}
              height={Math.round(l.size * 1.38)}
              viewBox="0 0 40 55"
              className="drop-shadow-[0_0_14px_rgba(245,138,7,0.65)]"
            >
              <defs>
                <radialGradient id={`sky-l-${idx}`} cx="50%" cy="68%" r="60%">
                  <stop offset="0%" stopColor="#FFF6C4" />
                  <stop offset="48%" stopColor="#FFB347" />
                  <stop offset="100%" stopColor="#D86512" />
                </radialGradient>
              </defs>
              <path
                d="M 8 10 Q 20 2 32 10 L 29 44 Q 20 49 11 44 Z"
                fill={`url(#sky-l-${idx})`}
                fillOpacity="0.92"
              />
              <ellipse cx="20" cy="44" rx="9" ry="2.8" fill="#5D260A" />
              <circle cx="20" cy="40" r="4" fill="#FFFBE0" fillOpacity="0.88" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Top label */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.28em] text-[#FFE49E]/85 uppercase"
      >
        <Sparkles className="h-3.5 w-3.5" />
        Cheers To New Beginnings
      </motion.div>

      {/* Center Hero: Golden 2027 */}
      <div className="relative z-20 flex max-w-[380px] flex-col items-center text-center">
        {/* Soft radiant golden backing halo for instant legibility over fireworks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(9,16,43,0.72)_0%,rgba(9,16,43,0.32)_55%,transparent_80%)] blur-md"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-hand relative text-3xl text-[#FFE49E] sm:text-4xl"
        >
          Happy New Year, {name}!
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.78, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.9,
            type: "spring",
            stiffness: 140,
            damping: 14,
          }}
          className="font-display gold-shimmer gold-glow-text relative mt-1 text-[5.4rem] leading-none font-bold tracking-tight sm:text-[7rem]"
        >
          {year}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="relative mt-4 max-w-[300px] text-sm leading-relaxed text-[#FFF6E5]/90 sm:text-base"
        >
          {finaleLine}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.65 }}
          className="font-hand relative mt-3 text-2xl text-[#FFE49E]"
        >
          — Warm wishes from {from}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="relative mt-3 text-[11px] tracking-wide text-[#FFE49E]/70"
        >
          Tap anywhere in the sky for more fireworks
        </motion.p>
      </div>

      {/* Bottom buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        className="relative z-20 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          id="finale-firework-btn"
          type="button"
          onClick={() => onLaunchFirework()}
          className="cursor-pointer inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F6C453]/50 bg-[#141D46]/80 px-5 py-2.5 text-sm font-semibold text-[#FFE49E] backdrop-blur-sm transition hover:bg-[#F6C453]/20"
        >
          <Sparkles className="h-4 w-4" />
          Light firework
        </button>

        <button
          id="finale-replay-btn"
          type="button"
          onClick={onReplay}
          className="btn-festive inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-[#FFF9EC] transition-transform hover:scale-[1.03]"
        >
          <RotateCcw className="h-4 w-4" />
          Replay
        </button>
      </motion.div>
    </div>
  );
}
