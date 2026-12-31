"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface SceneMessageProps {
  message: string;
  signOff: string;
  from: string;
  onNext: () => void;
}

export default function SceneMessage({
  message,
  signOff,
  from,
  onNext,
}: SceneMessageProps) {
  const [typedLength, setTypedLength] = useState(0);
  const done = typedLength >= message.length;

  useEffect(() => {
    if (done) return;
    const currentChar = message[typedLength];
    // Natural rhythmic typing pause after punctuation
    const delay =
      currentChar === "." || currentChar === "!"
        ? 220
        : currentChar === ","
          ? 125
          : 34;

    const timer = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 1, message.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedLength, done, message]);

  return (
    <div className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-between px-5 pt-20 pb-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#FFE49E]/80 uppercase">
          A Note For You
        </p>
      </motion.div>

      {/* Heirloom festive letter card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          if (!done) setTypedLength(message.length);
        }}
        className="glass-festive relative w-full max-w-[430px] cursor-pointer rounded-3xl px-7 py-9 sm:px-9 sm:py-11"
      >
        {/* Subtle gold corner brackets tucked neatly inside padding — never overlaps text */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 rounded-tl-md border-t border-l border-[#F6C453]/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 rounded-tr-md border-t border-r border-[#F6C453]/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 rounded-bl-md border-b border-l border-[#F6C453]/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 rounded-br-md border-r border-b border-[#F6C453]/55"
        />

        {/* Decorative divider */}
        <div className="mb-6 flex items-center justify-center gap-3 text-[#F6C453]">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#F6C453]/70" />
          <Sparkles className="h-4 w-4" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#F6C453]/70" />
        </div>

        {/* Typed text with stable min-height so card never jumps around */}
        <div className="min-h-[190px] sm:min-h-[170px]">
          <p className="font-display text-[1.22rem] leading-[1.78] font-medium text-[#FFF6E5] sm:text-[1.35rem]">
            {message.slice(0, typedLength)}
            {!done && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
                className="ml-0.5 inline-block h-[1.15em] w-[2px] translate-y-[3px] rounded-full bg-[#F6C453]"
              />
            )}
          </p>
        </div>

        {/* Sign-off once typing finishes */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: done ? 1 : 0, y: done ? 0 : 10 }}
          transition={{ duration: 0.65 }}
          className="mt-6 flex flex-col items-center border-t border-[#F6C453]/20 pt-5 text-center"
        >
          <p className="font-hand text-2xl text-[#FFE49E]">{signOff}</p>
          <p className="mt-1.5 text-xs font-semibold tracking-[0.2em] text-[#F6C453]/90 uppercase">
            — With wishes from {from}
          </p>
          <Heart className="mt-2.5 h-4 w-4 fill-[#EC407A] text-[#EC407A]" />
        </motion.div>

        {!done && (
          <p className="mt-4 text-center text-[11px] text-[#FFE49E]/60">
            Tap card to reveal instantly
          </p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <button
          id="message-next-btn"
          type="button"
          onClick={onNext}
          className="btn-festive inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold tracking-wide text-[#FFF9EC] transition-transform hover:scale-[1.03]"
        >
          Open your gift →
        </button>
      </motion.div>
    </div>
  );
}
