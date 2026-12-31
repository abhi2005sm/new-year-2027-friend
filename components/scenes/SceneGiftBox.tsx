"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X } from "lucide-react";
import type { PhotoCard } from "@/lib/config";
import { festiveAudio } from "@/lib/audio";

interface SceneGiftBoxProps {
  photos: PhotoCard[];
  onBurst: () => void;
  onNext: () => void;
}

export default function SceneGiftBox({
  photos,
  onBurst,
  onNext,
}: SceneGiftBoxProps) {
  const [opened, setOpened] = useState(false);
  const [activePhoto, setActivePhoto] = useState<PhotoCard | null>(null);

  const handleOpenGift = () => {
    if (opened) return;
    setOpened(true);
    festiveAudio.playGiftBurst();
    onBurst();
  };

  const rotations = [-4.5, 4, -3, 3.5];

  return (
    <div className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-between px-4 pt-20 pb-10">
      {/* Header strictly separated */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#FFE49E]/80 uppercase">
          {opened ? "Sweet Memories" : "Little Surprise"}
        </p>
        <h2 className="font-display mt-1 text-2xl font-bold text-[#FFF6E5] sm:text-3xl">
          {opened ? "Moments to treasure" : "Tap the gift box!"}
        </h2>
      </motion.div>

      {/* Center Stage: closed wobbling gift box OR burst-open floating Polaroid photo cards */}
      <div className="relative my-3 flex w-full max-w-[400px] flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="closed-gift"
              id="open-gift-btn"
              type="button"
              onClick={handleOpenGift}
              aria-label="Tap to open gift box"
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: [0, -2.5, 2.5, -1.8, 1.8, 0],
              }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{
                rotate: {
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  ease: "easeInOut",
                },
                scale: { duration: 0.55 },
              }}
              className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
            >
              {/* Soft golden halo behind gift */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,196,83,0.34)_0%,rgba(216,27,96,0.16)_48%,transparent_75%)] blur-xl transition-transform duration-500 group-hover:scale-110"
              />

              {/* Bow + Lid */}
              <div className="relative z-20 flex flex-col items-center">
                {/* Gleaming gold bow loops */}
                <svg
                  width="120"
                  height="52"
                  viewBox="0 0 120 52"
                  className="-mb-2 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="goldBow" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF2B8" />
                      <stop offset="50%" stopColor="#F6C453" />
                      <stop offset="100%" stopColor="#C98A0C" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 60 36 C 36 8 10 14 18 32 C 25 46 48 44 60 36 Z"
                    fill="url(#goldBow)"
                    stroke="#A66D07"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 60 36 C 84 8 110 14 102 32 C 95 46 72 44 60 36 Z"
                    fill="url(#goldBow)"
                    stroke="#A66D07"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="60"
                    cy="36"
                    r="11"
                    fill="url(#goldBow)"
                    stroke="#A66D07"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Lid box */}
                <div className="relative h-11 w-[196px] rounded-xl border border-[#FFE49E]/45 bg-gradient-to-b from-[#F58A07] to-[#D66A00] shadow-[0_8px_18px_rgba(0,0,0,0.45)]">
                  <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#E6AC2E] via-[#FFE9A6] to-[#D69615]" />
                </div>
              </div>

              {/* Gift Base */}
              <div className="relative z-10 -mt-1 h-[152px] w-[176px] overflow-hidden rounded-b-2xl border border-[#FF94B8]/35 bg-gradient-to-b from-[#D81B60] via-[#B71552] to-[#870E3B] shadow-[0_20px_48px_rgba(0,0,0,0.6)]">
                {/* Vertical gold ribbon */}
                <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#E6AC2E] via-[#FFE9A6] to-[#D69615] shadow-md" />
                {/* Horizontal gold ribbon */}
                <div className="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 bg-gradient-to-b from-[#FFE9A6] via-[#F6C453] to-[#C98A0C] opacity-95 shadow-sm" />
                {/* Subtle diagonal sparkle accents */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_24%,rgba(255,244,196,0.22)_0%,transparent_28%)]" />
              </div>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#F6C453]/45 bg-[#161D46]/80 px-5 py-2 text-xs font-semibold tracking-wider text-[#FFE49E] uppercase backdrop-blur-sm">
                <Gift className="h-3.5 w-3.5" />
                Tap to unwrap
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened-photos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex w-full flex-col items-center"
            >
              {/* Bursting floating Polaroid photo grid — cleanly separated so cards never block captions */}
              <div className="grid w-full grid-cols-2 gap-3.5 sm:gap-4">
                {photos.slice(0, 4).map((photo, idx) => (
                  <motion.button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    initial={{
                      opacity: 0,
                      scale: 0.25,
                      y: 110,
                      x: idx % 2 === 0 ? 35 : -35,
                      rotate: 0,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: [0, idx % 2 === 0 ? -5 : 5, 0],
                      x: 0,
                      rotate: rotations[idx % rotations.length],
                    }}
                    transition={{
                      opacity: { duration: 0.4, delay: idx * 0.1 },
                      scale: {
                        type: "spring",
                        stiffness: 185,
                        damping: 16,
                        delay: idx * 0.1,
                      },
                      x: {
                        type: "spring",
                        stiffness: 160,
                        damping: 16,
                        delay: idx * 0.1,
                      },
                      rotate: {
                        type: "spring",
                        stiffness: 140,
                        delay: idx * 0.1,
                      },
                      y: {
                        duration: 3.6 + idx * 0.45,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        delay: 0.65 + idx * 0.15,
                      },
                    }}
                    className="group cursor-pointer rounded-xl bg-[#FFF9F0] p-2 pb-3 text-left shadow-[0_14px_34px_rgba(0,0,0,0.5)] transition-transform hover:z-20 hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6C453]"
                  >
                    <div className="aspect-[3/3.5] w-full overflow-hidden rounded-lg bg-[#1A1A3A]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="font-hand mt-2 line-clamp-1 text-center text-[15px] leading-snug font-semibold text-[#3C1A24] sm:text-base">
                      {photo.caption}
                    </p>
                  </motion.button>
                ))}
              </div>

              <p className="mt-4 text-center text-xs text-[#FFE49E]/75">
                Tap any photo card to view closer
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <button
          id="gift-next-btn"
          type="button"
          onClick={onNext}
          className="btn-festive inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold tracking-wide text-[#FFF9EC] transition-transform hover:scale-[1.03]"
        >
          Pop the balloons →
        </button>
      </motion.div>

      {/* Lightbox modal for tapped photo */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060A1E]/85 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.86, opacity: 0, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] rounded-2xl bg-[#FFF9F0] p-3 pb-5 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setActivePhoto(null)}
                className="absolute -top-3 -right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#D81B60] text-white shadow-lg transition hover:scale-105"
              >
                <X className="h-4.5 w-4.5" />
              </button>
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#1A1A3A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-hand mt-3 text-center text-2xl font-semibold text-[#3C1A24]">
                {activePhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
