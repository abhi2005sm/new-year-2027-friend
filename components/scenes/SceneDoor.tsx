"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface SceneDoorProps {
  name: string;
  welcomeTitle: string;
  onEnterStart: () => void;
  onComplete: () => void;
}

function MangoLeafToran() {
  const leafCount = 9;
  const leaves = Array.from({ length: leafCount }, (_, i) => i);

  return (
    <div className="pointer-events-none relative w-full select-none">
      {/* Top braided rope */}
      <svg
        viewBox="0 0 360 88"
        className="h-auto w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mangoLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B8F49" />
            <stop offset="55%" stopColor="#236B32" />
            <stop offset="100%" stopColor="#164A21" />
          </linearGradient>
          <radialGradient id="marigoldBloom" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFD26A" />
            <stop offset="55%" stopColor="#F58A07" />
            <stop offset="100%" stopColor="#C85D00" />
          </radialGradient>
          <radialGradient id="pinkBloom" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FF94B8" />
            <stop offset="58%" stopColor="#D81B60" />
            <stop offset="100%" stopColor="#8E0E40" />
          </radialGradient>
        </defs>

        {/* Draped golden thread */}
        <path
          d="M 4 14 Q 90 34 180 18 Q 270 34 356 14"
          fill="none"
          stroke="#F6C453"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Mango leaves hanging down */}
        {leaves.map((i) => {
          const x = 28 + i * 38;
          const curveY =
            i < 4
              ? 18 + Math.sin((i / 4) * Math.PI) * 9
              : 18 + Math.sin(((i - 4) / 4) * Math.PI) * 9;
          const tilt = (i - 4) * 3.5;
          return (
            <g key={i} transform={`translate(${x}, ${curveY}) rotate(${tilt})`}>
              <path
                d="M 0 0 C -11 16 -12 36 0 54 C 12 36 11 16 0 0 Z"
                fill="url(#mangoLeaf)"
                stroke="#0F3518"
                strokeWidth="0.9"
              />
              {/* Leaf center vein */}
              <path
                d="M 0 4 L 0 48"
                stroke="#64B86E"
                strokeWidth="1"
                strokeOpacity="0.6"
              />
            </g>
          );
        })}

        {/* Alternating marigold & deep pink flowers across top */}
        {Array.from({ length: 13 }, (_, i) => {
          const x = 14 + i * 27.6;
          const y = 16 + Math.sin((i / 12) * Math.PI * 2) * 5 + (i % 2 === 0 ? 0 : 4);
          const isPink = i % 3 === 1;
          const r = i % 2 === 0 ? 11.5 : 9.5;
          return (
            <g key={`f-${i}`}>
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={isPink ? "url(#pinkBloom)" : "url(#marigoldBloom)"}
                stroke={isPink ? "#7A0A35" : "#A64B00"}
                strokeWidth="0.8"
              />
              <circle
                cx={x - 1}
                cy={y - 1.5}
                r={r * 0.42}
                fill={isPink ? "#FFB6D0" : "#FFE28A"}
                fillOpacity="0.65"
              />
            </g>
          );
        })}

        {/* Center golden tassel drop */}
        <g transform="translate(180, 26)">
          <line x1="0" y1="0" x2="0" y2="28" stroke="#F6C453" strokeWidth="2" />
          <circle cx="0" cy="30" r="6" fill="url(#pinkBloom)" />
          <circle cx="0" cy="40" r="4.5" fill="url(#marigoldBloom)" />
          <path d="M -3 44 L 0 54 L 3 44 Z" fill="#F6C453" />
        </g>
      </svg>
    </div>
  );
}

function SideGarland({ side }: { side: "left" | "right" }) {
  const beads = Array.from({ length: 13 }, (_, i) => i);
  return (
    <div
      className={`pointer-events-none flex flex-col items-center gap-[3px] py-2 select-none ${
        side === "left" ? "-ml-1.5" : "-mr-1.5"
      }`}
      aria-hidden="true"
    >
      {beads.map((i) => {
        const isPink = i % 4 === 2;
        const isBell = i === beads.length - 1;
        if (isBell) {
          return (
            <div
              key={i}
              className="mt-0.5 flex flex-col items-center"
            >
              <div className="h-2.5 w-2.5 rounded-full bg-[#D81B60] shadow-[0_0_8px_rgba(216,27,96,0.5)]" />
              <div className="h-3 w-3.5 rounded-b-full bg-gradient-to-b from-[#FFE49E] to-[#C68A12] shadow-md" />
            </div>
          );
        }
        return (
          <div
            key={i}
            className="rounded-full shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            style={{
              width: i % 2 === 0 ? 15 : 13,
              height: i % 2 === 0 ? 15 : 13,
              background: isPink
                ? "radial-gradient(circle at 35% 30%, #FF9AC0, #D81B60 65%, #7D0B37)"
                : i % 3 === 0
                  ? "radial-gradient(circle at 35% 30%, #FFF0A6, #FFB300 65%, #B86B00)"
                  : "radial-gradient(circle at 35% 30%, #FFD47A, #F58A07 65%, #AD4E00)",
            }}
          />
        );
      })}
    </div>
  );
}

function DoorLeaf({ side, isOpen }: { side: "left" | "right"; isOpen: boolean }) {
  const isLeft = side === "left";
  return (
    <motion.div
      animate={{
        rotateY: isOpen ? (isLeft ? -112 : 112) : 0,
      }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformOrigin: isLeft ? "left center" : "right center",
        backfaceVisibility: "hidden",
      }}
      className="relative h-full w-1/2 overflow-hidden border-[#5D2912] bg-gradient-to-b from-[#6B2D14] via-[#53210E] to-[#3A1608] shadow-[inset_0_0_24px_rgba(0,0,0,0.55)]"
    >
      {/* Subtle carved outer border */}
      <div
        className={`absolute inset-y-2 ${
          isLeft ? "left-2 right-1" : "left-1 right-2"
        } flex flex-col justify-between gap-2 rounded-sm border border-[#C98B3B]/45 p-2`}
      >
        {/* Top carved panel */}
        <div className="flex-1 rounded-sm border border-[#D49746]/45 bg-[#461B0B]/70 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55)]">
          <div className="flex h-full items-center justify-center">
            <div className="h-8 w-8 rotate-45 rounded-[3px] border border-[#F6C453]/45 bg-[#632912]/60">
              <div className="m-2 h-3.5 w-3.5 rounded-full bg-[#F6C453]/50" />
            </div>
          </div>
        </div>

        {/* Middle brass stud strip */}
        <div className="flex items-center justify-around py-0.5">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#FFF0B3] to-[#B07A14] shadow-sm"
            />
          ))}
        </div>

        {/* Bottom carved panel */}
        <div className="flex-1 rounded-sm border border-[#D49746]/45 bg-[#461B0B]/70 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55)]">
          <div className="flex h-full items-center justify-center">
            <div className="h-7 w-7 rounded-full border border-[#F6C453]/40 bg-[#632912]/55" />
          </div>
        </div>
      </div>

      {/* Brass knocker ring */}
      <div
        className={`absolute top-[49%] -translate-y-1/2 ${
          isLeft ? "right-2.5" : "left-2.5"
        } flex flex-col items-center`}
      >
        <div className="h-4 w-4 rounded-full border border-[#FFF0B3]/70 bg-gradient-to-b from-[#F6C453] to-[#9E6B0F] shadow-md" />
        <div className="-mt-1 h-4 w-4 rounded-full border-[2.5px] border-[#F6C453] shadow-[0_2px_6px_rgba(0,0,0,0.5)]" />
      </div>

      {/* Warm edge glow along center seam */}
      <div
        className={`absolute inset-y-0 w-[2px] ${
          isLeft ? "right-0" : "left-0"
        } bg-gradient-to-b from-transparent via-[#FFE49E]/70 to-transparent`}
      />
    </motion.div>
  );
}

export default function SceneDoor({
  welcomeTitle,
  onEnterStart,
  onComplete,
}: SceneDoorProps) {
  const [opened, setOpened] = useState(false);

  const handleTapEnter = () => {
    if (opened) return;
    setOpened(true);
    onEnterStart();
    window.setTimeout(() => {
      onComplete();
    }, 3400);
  };

  return (
    <div className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-5 pt-16 pb-12">
      {/* Subtle festive label — strictly above door, never obscured */}
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-3 text-center text-xs font-semibold tracking-[0.26em] text-[#FFE49E]/85 uppercase"
      >
        Happy New Year 2027
      </motion.p>

      {/* Decorated Door Assembly */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[318px] flex-col items-center"
      >
        {/* Top Mango-Leaf Toran & Marigold Garland */}
        <div className="relative z-30 -mb-5 w-[108%]">
          <MangoLeafToran />
        </div>

        {/* Door frame flanked cleanly by marigold garlands */}
        <div className="relative flex w-full items-stretch justify-center">
          <div className="z-20 flex items-start pt-5">
            <SideGarland side="left" />
          </div>

          {/* Arched carved wooden frame */}
          <div
            onClick={handleTapEnter}
            role="button"
            tabIndex={0}
            aria-label="Tap to enter celebration"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleTapEnter();
              }
            }}
            className="perspective-door relative aspect-[3/4.2] w-[248px] cursor-pointer overflow-hidden rounded-t-[26px] rounded-b-md border-[6px] border-[#8A4D22] bg-[#1D0F07] shadow-[0_24px_60px_rgba(0,0,0,0.72),0_0_45px_rgba(245,138,7,0.22)] outline-none focus-visible:ring-2 focus-visible:ring-[#F6C453]"
          >
            {/* Warm golden interior courtyard revealed when door opens */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_45%,#FFF3CE_0%,#FFB84D_42%,#D81B60_88%,#330B22_100%)] px-4 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.72 }}
                animate={
                  opened
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.72 }
                }
                transition={{ delay: 0.45, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-2"
              >
                <Sparkles className="h-7 w-7 text-[#5A1808] drop-shadow-sm" />
                <h1 className="font-display text-2xl leading-snug font-bold text-[#2F0D18] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]">
                  {welcomeTitle}
                </h1>
                <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#591A16] uppercase">
                  So glad you&apos;re here
                </p>
              </motion.div>
            </div>

            {/* Double wooden doors */}
            <div className="preserve-3d absolute inset-0 flex">
              <DoorLeaf side="left" isOpen={opened} />
              <DoorLeaf side="right" isOpen={opened} />
            </div>

            {/* Inviting golden vertical seam shimmer before tap */}
            {!opened && (
              <motion.div
                animate={{ opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#FFE49E] shadow-[0_0_16px_4px_rgba(255,200,70,0.65)]"
              />
            )}
          </div>

          <div className="z-20 flex items-start pt-5">
            <SideGarland side="right" />
          </div>
        </div>

        {/* Wooden doorstep */}
        <div className="relative z-10 h-3.5 w-[274px] rounded-b-lg border-t border-[#F6C453]/35 bg-gradient-to-b from-[#6B3B1A] to-[#3B1E0C] shadow-[0_10px_25px_rgba(0,0,0,0.6)]" />
      </motion.div>

      {/* Bottom CTA — strictly separated from door decoration */}
      <div className="mt-7 flex min-h-[76px] flex-col items-center justify-start text-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center gap-2.5"
            >
              <button
                id="tap-to-enter-btn"
                type="button"
                onClick={handleTapEnter}
                className="btn-festive inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full px-8 py-3 text-base font-bold tracking-wide text-[#FFF9EC] transition-transform hover:scale-[1.03]"
              >
                <Sparkles className="h-4.5 w-4.5" />
                Tap to enter
              </button>
              <p className="text-xs text-[#FFE49E]/70">
                Best enjoyed with soft festive sound on
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="flex flex-col items-center gap-3"
            >
              <p className="font-hand text-3xl text-[#FFE49E] gold-glow-text">
                {welcomeTitle}
              </p>
              <button
                id="door-continue-btn"
                type="button"
                onClick={onComplete}
                className="cursor-pointer rounded-full border border-[#F6C453]/45 bg-[#161D46]/80 px-5 py-2 text-xs font-semibold tracking-wider text-[#FFE49E] uppercase backdrop-blur-sm transition hover:bg-[#F6C453]/20"
              >
                Step inside →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
