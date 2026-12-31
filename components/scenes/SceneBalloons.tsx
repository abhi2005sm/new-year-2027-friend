"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { BalloonWish } from "@/lib/config";
import { festiveAudio } from "@/lib/audio";

interface SceneBalloonsProps {
  wishes: BalloonWish[];
  onPopBurst: (x: number, y: number, color: string) => void;
  onNext: () => void;
}

const BALLOON_LANES = [
  { left: "2%", delay: 0, duration: 11.2 },
  { left: "30%", delay: 2.0, duration: 12.1 },
  { left: "58%", delay: 0.8, duration: 10.8 },
  { left: "72%", delay: 3.4, duration: 11.8 },
  { left: "16%", delay: 4.9, duration: 12.4 },
  { left: "44%", delay: 6.1, duration: 11.3 },
];

export default function SceneBalloons({
  wishes,
  onPopBurst,
  onNext,
}: SceneBalloonsProps) {
  const [poppedIndices, setPoppedIndices] = useState<number[]>([]);
  const [lastPopped, setLastPopped] = useState<{
    index: number;
    wish: string;
    label: string;
    color: string;
  } | null>(null);
  const draggingRef = useRef<Record<number, boolean>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(
    () =>
      wishes.slice(0, 6).map((wish, index) => ({
        ...wish,
        index,
        lane: BALLOON_LANES[index % BALLOON_LANES.length],
      })),
    [wishes]
  );

  const allPopped = poppedIndices.length >= items.length;

  const handlePop = (
    index: number,
    wish: BalloonWish,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (draggingRef.current[index]) {
      draggingRef.current[index] = false;
      return;
    }
    if (poppedIndices.includes(index)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.36;

    festiveAudio.playBalloonPop();
    onPopBurst(cx, cy, wish.color);

    setPoppedIndices((prev) => [...prev, index]);
    setLastPopped({
      index,
      wish: wish.wish,
      label: wish.label,
      color: wish.color,
    });
  };

  return (
    <div className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-between px-4 pt-20 pb-8">
      {/* Clean top heading & live pop toast — strictly above balloon stage */}
      <div className="relative z-30 flex w-full max-w-[430px] flex-col items-center text-center">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#FFE49E]/80 uppercase">
          Make A Wish
        </p>
        <h2 className="font-display mt-1 text-2xl font-bold text-[#FFF6E5] sm:text-3xl">
          Pop the balloons!
        </h2>
        <p className="mt-1 text-xs text-[#FFE49E]/75">
          Drag them around or tap to pop ({poppedIndices.length}/{items.length})
        </p>
      </div>

      {/* Dedicated floating & draggable balloon sky lane */}
      <div
        ref={stageRef}
        className="relative my-2 h-[290px] w-full max-w-[440px] overflow-visible sm:h-[330px]"
      >
        <AnimatePresence>
          {items.map((item) => {
            const isPopped = poppedIndices.includes(item.index);
            if (isPopped) return null;

            return (
              <motion.div
                key={item.index}
                drag
                dragMomentum={true}
                dragElastic={0.18}
                dragConstraints={{
                  top: -90,
                  bottom: 120,
                  left: -120,
                  right: 120,
                }}
                onDragStart={() => {
                  draggingRef.current[item.index] = true;
                }}
                onDragEnd={() => {
                  window.setTimeout(() => {
                    draggingRef.current[item.index] = false;
                  }, 120);
                }}
                style={{ left: item.lane.left, bottom: -16 }}
                initial={{ y: 40, opacity: 0 }}
                animate={{
                  y: [20, -195, -245],
                  x: [0, item.index % 2 === 0 ? 14 : -14, item.index % 2 === 0 ? -8 : 8],
                  opacity: [0, 1, 1, 0],
                }}
                exit={{ scale: 1.45, opacity: 0, transition: { duration: 0.16 } }}
                transition={{
                  y: {
                    duration: item.lane.duration,
                    repeat: Infinity,
                    delay: item.lane.delay,
                    ease: "linear",
                  },
                  x: {
                    duration: item.lane.duration * 0.5,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  },
                  opacity: {
                    duration: item.lane.duration,
                    repeat: Infinity,
                    delay: item.lane.delay,
                    times: [0, 0.12, 0.88, 1],
                  },
                }}
                whileHover={{ scale: 1.08 }}
                whileDrag={{ scale: 1.12, zIndex: 40 }}
                className="absolute z-20 cursor-grab touch-none active:cursor-grabbing"
              >
                <button
                  type="button"
                  onClick={(e) => handlePop(item.index, item, e)}
                  aria-label={`Pop ${item.label} balloon to reveal wish`}
                  className="group relative flex flex-col items-center focus:outline-none"
                >
                  {/* Glossy Balloon SVG */}
                  <svg
                    width="74"
                    height="112"
                    viewBox="0 0 74 112"
                    className="drop-shadow-[0_10px_22px_rgba(0,0,0,0.42)]"
                  >
                    <defs>
                      <radialGradient
                        id={`balloon-grad-${item.index}`}
                        cx="36%"
                        cy="28%"
                        r="68%"
                      >
                        <stop offset="0%" stopColor={item.highlight} />
                        <stop offset="52%" stopColor={item.color} />
                        <stop offset="100%" stopColor="#3B0B24" stopOpacity="0.88" />
                      </radialGradient>
                    </defs>
                    {/* Curved floating string */}
                    <path
                      d="M 37 78 Q 29 90 38 99 T 34 111"
                      fill="none"
                      stroke="#FFE49E"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    {/* Balloon knot */}
                    <path d="M 33 74 L 41 74 L 38 79 L 36 79 Z" fill={item.color} />
                    {/* Balloon body */}
                    <ellipse
                      cx="37"
                      cy="41"
                      rx="30"
                      ry="34"
                      fill={`url(#balloon-grad-${item.index})`}
                    />
                    {/* Specular glossy shine */}
                    <ellipse
                      cx="26"
                      cy="26"
                      rx="6.5"
                      ry="12"
                      transform="rotate(-24 26 26)"
                      fill="#FFFFFF"
                      fillOpacity="0.36"
                    />
                    <text
                      x="37"
                      y="45"
                      textAnchor="middle"
                      fill="#FFFBF2"
                      fontSize="11.5"
                      fontWeight="700"
                      letterSpacing="0.04em"
                    >
                      {item.label}
                    </text>
                  </svg>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Celebration center badge when all balloons are popped */}
        {allPopped && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <Sparkles className="h-9 w-9 text-[#F6C453]" />
            <p className="font-hand mt-2 text-3xl text-[#FFE49E] gold-glow-text">
              All wishes unlocked!
            </p>
            <button
              type="button"
              onClick={() => {
                setPoppedIndices([]);
                setLastPopped(null);
              }}
              className="mt-3 cursor-pointer rounded-full border border-[#F6C453]/40 bg-[#161D46]/80 px-4 py-1.5 text-xs font-medium text-[#FFE49E] hover:bg-[#F6C453]/20"
            >
              Float them again
            </button>
          </motion.div>
        )}
      </div>

      {/* Revealed Wishes Tray — strictly separated below the balloons, zero overlap */}
      <div className="relative z-30 flex w-full max-w-[430px] flex-col gap-2">
        <div className="min-h-[58px]">
          <AnimatePresence mode="wait">
            {lastPopped ? (
              <motion.div
                key={lastPopped.index}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="glass-festive flex items-center gap-3 rounded-2xl px-4 py-3 text-left"
              >
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_0_10px_rgba(255,228,158,0.6)]"
                  style={{ backgroundColor: lastPopped.color }}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#FFE49E]/80 uppercase">
                    {lastPopped.label}
                  </p>
                  <p className="text-sm font-medium text-[#FFF6E5]">
                    {lastPopped.wish}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl border border-[#F6C453]/20 bg-[#101638]/60 px-4 py-3 text-center text-xs text-[#FFE49E]/75"
              >
                Each balloon holds a fun wish for your 2027 ✨
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tiny compact pills showing all unlocked wishes */}
        {poppedIndices.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5 pt-1">
            {poppedIndices.map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  setLastPopped({
                    index: idx,
                    wish: items[idx].wish,
                    label: items[idx].label,
                    color: items[idx].color,
                  })
                }
                className="cursor-pointer rounded-full border border-[#F6C453]/30 bg-[#161D46]/80 px-2.5 py-1 text-[11px] font-medium text-[#FFE49E] transition hover:border-[#F6C453]/70"
              >
                {items[idx].label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-2 flex justify-center">
          <button
            id="balloons-next-btn"
            type="button"
            onClick={onNext}
            className="btn-festive inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold tracking-wide text-[#FFF9EC] transition-transform hover:scale-[1.03]"
          >
            Grand finale →
          </button>
        </div>
      </div>
    </div>
  );
}
