"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { festiveAudio } from "@/lib/audio";

interface SceneRangoliProps {
  onNext: () => void;
}

function FairyLightsStrip() {
  const bulbs = Array.from({ length: 11 }, (_, i) => i);
  return (
    <div
      className="pointer-events-none absolute top-11 right-0 left-0 z-10 w-full overflow-hidden"
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 58" className="h-auto w-full">
        <path
          d="M -4 8 Q 100 44 200 18 Q 300 44 404 8"
          fill="none"
          stroke="#F6C453"
          strokeOpacity="0.48"
          strokeWidth="1.5"
        />
        {bulbs.map((i) => {
          const t = i / (bulbs.length - 1);
          const x = t * 400;
          const y =
            t < 0.5
              ? 8 + Math.sin(t * 2 * Math.PI) * 18 + t * 10
              : 18 + Math.sin((t - 0.5) * 2 * Math.PI) * 18 - (t - 0.5) * 10;
          const colors = ["#FFE49E", "#FFB347", "#FF8CB4", "#FFF6E5"];
          const c = colors[i % colors.length];
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y + 6}
                r="8"
                fill={c}
                fillOpacity="0.24"
                style={{
                  animation: `twinkle-dot ${1.8 + (i % 4) * 0.4}s ease-in-out ${i * 0.18}s infinite`,
                }}
              />
              <line
                x1={x}
                y1={y}
                x2={x}
                y2={y + 4}
                stroke="#F6C453"
                strokeWidth="1"
              />
              <circle
                cx={x}
                cy={y + 6}
                r="3.4"
                fill={c}
                style={{
                  animation: `twinkle-dot ${1.8 + (i % 4) * 0.4}s ease-in-out ${i * 0.18}s infinite`,
                }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function HangingLantern({
  color,
  accent,
  side,
  delayed = false,
}: {
  color: string;
  accent: string;
  side: "left" | "right";
  delayed?: boolean;
}) {
  return (
    <div
      className={`pointer-events-none absolute top-14 z-10 ${
        side === "left" ? "left-2 sm:left-6" : "right-2 sm:right-6"
      } ${delayed ? "animate-lantern-sway-delayed" : "animate-lantern-sway"}`}
      aria-hidden="true"
    >
      <svg width="42" height="92" viewBox="0 0 42 92">
        <line x1="21" y1="0" x2="21" y2="20" stroke="#F6C453" strokeWidth="1.5" />
        {/* Top cap */}
        <rect x="13" y="19" width="16" height="5" rx="2" fill="#F6C453" />
        {/* Lantern body */}
        <ellipse
          cx="21"
          cy="43"
          rx="15"
          ry="20"
          fill={color}
          fillOpacity="0.92"
        />
        <ellipse
          cx="21"
          cy="43"
          rx="7"
          ry="19"
          fill={accent}
          fillOpacity="0.5"
        />
        {/* Inner glowing heart */}
        <ellipse cx="21" cy="44" rx="6" ry="9" fill="#FFF3C4" fillOpacity="0.78" />
        {/* Gold decorative bands */}
        <path
          d="M 8 33 Q 21 37 34 33"
          fill="none"
          stroke="#FFE49E"
          strokeWidth="1"
          strokeOpacity="0.75"
        />
        <path
          d="M 8 53 Q 21 57 34 53"
          fill="none"
          stroke="#FFE49E"
          strokeWidth="1"
          strokeOpacity="0.75"
        />
        {/* Bottom cap & tassel */}
        <rect x="14" y="61" width="14" height="4" rx="1.5" fill="#F6C453" />
        <line x1="21" y1="65" x2="21" y2="83" stroke="#FFE49E" strokeWidth="2" />
        <path d="M 18 82 L 21 90 L 24 82 Z" fill="#F58A07" />
      </svg>
    </div>
  );
}

function RangoliSvg() {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);
  const dots = Array.from({ length: 12 }, (_, i) => i * 30 + 15);

  return (
    <svg
      viewBox="-150 -150 300 300"
      className="h-[240px] w-[240px] drop-shadow-[0_0_28px_rgba(245,138,7,0.3)] sm:h-[275px] sm:w-[275px]"
      aria-label="Animated festive floral rangoli"
    >
      {/* Subtle rotating glow backing */}
      <motion.circle
        cx="0"
        cy="0"
        r="134"
        fill="url(#rangoliHalo)"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
      />
      <defs>
        <radialGradient id="rangoliHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F58A07" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#D81B60" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#09102B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer gold guide circle draws itself */}
      <motion.circle
        cx="0"
        cy="0"
        r="128"
        fill="none"
        stroke="#F6C453"
        strokeWidth="2.2"
        strokeDasharray="6 6"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />

      {/* Outer 12 marigold & deep pink scalloped petals */}
      <motion.g
        initial={{ rotate: -18 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {outerPetals.map((angle, i) => {
          const isPink = i % 2 === 1;
          return (
            <g key={`out-${angle}`} transform={`rotate(${angle})`}>
              <motion.path
                d="M 0 -58 C -26 -84 -24 -116 0 -126 C 24 -116 26 -84 0 -58 Z"
                stroke={isPink ? "#FF8CB4" : "#FFD07A"}
                strokeWidth="2"
                fill={isPink ? "#D81B60" : "#F58A07"}
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 0.85 }}
                transition={{
                  pathLength: {
                    duration: 0.95,
                    delay: 0.18 + i * 0.055,
                    ease: "easeInOut",
                  },
                  fillOpacity: {
                    duration: 0.55,
                    delay: 0.85 + i * 0.05,
                  },
                }}
              />
              {/* Inner petal vein */}
              <motion.path
                d="M 0 -68 C -10 -86 -8 -104 0 -114 C 8 -104 10 -86 0 -68 Z"
                stroke="#FFE49E"
                strokeWidth="1.2"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.78 }}
                transition={{
                  duration: 0.6,
                  delay: 0.9 + i * 0.04,
                }}
              />
            </g>
          );
        })}
      </motion.g>

      {/* Outer pearl dots */}
      {dots.map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = Math.sin(rad) * 116;
        const cy = -Math.cos(rad) * 116;
        return (
          <motion.circle
            key={`dot-${angle}`}
            cx={cx}
            cy={cy}
            r="4.2"
            fill="#FFE49E"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.25 + i * 0.04, type: "spring", stiffness: 260 }}
          />
        );
      })}

      {/* Middle gold ring */}
      <motion.circle
        cx="0"
        cy="0"
        r="64"
        fill="#151940"
        fillOpacity="0.6"
        stroke="#F6C453"
        strokeWidth="2.5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.95, delay: 0.6 }}
      />

      {/* Inner 8 lotus petals */}
      {innerPetals.map((angle, i) => (
        <g key={`in-${angle}`} transform={`rotate(${angle})`}>
          <motion.path
            d="M 0 -22 C -19 -36 -18 -58 0 -66 C 18 -58 19 -36 0 -22 Z"
            stroke="#FFE49E"
            strokeWidth="1.8"
            fill={i % 2 === 0 ? "#F6C453" : "#EC407A"}
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 0.92 }}
            transition={{
              pathLength: { duration: 0.75, delay: 1.0 + i * 0.06 },
              fillOpacity: { duration: 0.45, delay: 1.45 + i * 0.05 },
            }}
          />
        </g>
      ))}

      {/* Core golden bloom */}
      <motion.circle
        cx="0"
        cy="0"
        r="24"
        fill="#D81B60"
        stroke="#FFE49E"
        strokeWidth="2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.65, type: "spring", stiffness: 200 }}
      />
      <motion.circle
        cx="0"
        cy="0"
        r="12"
        fill="#FFE49E"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.85, type: "spring", stiffness: 220 }}
      />
      <motion.circle
        cx="0"
        cy="0"
        r="5"
        fill="#F58A07"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.0, type: "spring", stiffness: 260 }}
      />
    </svg>
  );
}

function DiyaLamp({
  lit,
  onTap,
}: {
  lit: boolean;
  onTap: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={lit ? "Glowing diya lamp" : "Unlit diya lamp"}
      className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
    >
      {/* Flame & warm halo */}
      <div className="relative h-8 w-8">
        {lit && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 -top-1 rounded-full bg-[radial-gradient(circle,rgba(255,220,120,0.9)_0%,rgba(245,138,7,0.45)_48%,transparent_75%)] blur-[2px]"
            />
            <motion.svg
              viewBox="0 0 24 32"
              className="animate-flame relative mx-auto h-7 w-6 drop-shadow-[0_0_8px_rgba(255,200,80,0.95)]"
              initial={{ opacity: 0, scale: 0.2, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, type: "spring" }}
            >
              <path
                d="M12 2 C12 2 20 12 20 20 C20 25.5 16.4 29 12 29 C7.6 29 4 25.5 4 20 C4 12 12 2 12 2 Z"
                fill="#F58A07"
              />
              <path
                d="M12 10 C12 10 16.5 16.5 16.5 21 C16.5 24.5 14.5 26.8 12 26.8 C9.5 26.8 7.5 24.5 7.5 21 C7.5 16.5 12 10 12 10 Z"
                fill="#FFF1B0"
              />
            </motion.svg>
          </>
        )}
      </div>

      {/* Earthen clay bowl */}
      <svg width="46" height="24" viewBox="0 0 46 24" className="-mt-1.5">
        <defs>
          <linearGradient id="clayBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D97236" />
            <stop offset="100%" stopColor="#7C2E14" />
          </linearGradient>
        </defs>
        <path
          d="M 4 7 Q 23 13 42 7 L 36 20 Q 23 24 10 20 Z"
          fill="url(#clayBody)"
          stroke="#F6C453"
          strokeOpacity={lit ? "0.65" : "0.28"}
          strokeWidth="1"
        />
        <ellipse
          cx="23"
          cy="7"
          rx="18.5"
          ry="4.2"
          fill={lit ? "#FFB84D" : "#5A2411"}
          fillOpacity={lit ? "0.75" : "0.85"}
        />
      </svg>
    </button>
  );
}

export default function SceneRangoli({ onNext }: SceneRangoliProps) {
  const diyaCount = 6;
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const timers: number[] = [];
    for (let i = 0; i < diyaCount; i++) {
      const t = window.setTimeout(() => {
        setLitCount(i + 1);
        festiveAudio.playDiyaLight(i);
      }, 1500 + i * 480);
      timers.push(t);
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-between px-5 pt-24 pb-10">
      {/* Top perimeter decorations strictly away from center text */}
      <FairyLightsStrip />
      <HangingLantern color="#F58A07" accent="#FFE49E" side="left" />
      <HangingLantern color="#D81B60" accent="#FF9EC2" side="right" delayed />

      {/* Title block in safe center column */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 mt-4 max-w-[260px] text-center sm:max-w-sm"
      >
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#FFE49E]/80 uppercase">
          Festival Lights
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold text-[#FFF6E5] sm:text-4xl">
          Lighting up 2027
        </h2>
      </motion.div>

      {/* Centerpiece self-drawing Rangoli */}
      <div className="relative z-20 my-2 flex flex-col items-center">
        <RangoliSvg />

        {/* Row of 6 earthen diyas lighting one by one */}
        <div className="mt-4 flex flex-wrap items-end justify-center gap-1.5 sm:gap-3">
          {Array.from({ length: diyaCount }, (_, i) => (
            <DiyaLamp
              key={i}
              lit={i < litCount}
              onTap={() => {
                setLitCount((prev) => Math.max(prev, i + 1));
                festiveAudio.playDiyaLight(i);
              }}
            />
          ))}
        </div>

        <p className="mt-2.5 text-xs text-[#FFE49E]/75">
          {litCount < diyaCount
            ? `Lighting diyas… (${litCount}/${diyaCount})`
            : "Every lamp is glowing brightly"}
        </p>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="relative z-20"
      >
        <button
          id="rangoli-next-btn"
          type="button"
          onClick={onNext}
          className="btn-festive inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold tracking-wide text-[#FFF9EC] transition-transform hover:scale-[1.03]"
        >
          See the sparkles →
        </button>
      </motion.div>
    </div>
  );
}
