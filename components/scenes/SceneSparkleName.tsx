"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface SceneSparkleNameProps {
  line1: string;
  line2: string;
  onNext: () => void;
}

interface MorphSpark {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
  delay: number;
}

const SPARK_COLORS = ["#FFE49E", "#F6C453", "#FFB347", "#F58A07", "#FF8CB4", "#FFF6E5"];

export default function SceneSparkleName({
  line1,
  line2,
  onNext,
}: SceneSparkleNameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const swirlRef = useRef<{ x: number; y: number } | null>(null);
  const [formed, setFormed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let sparks: MorphSpark[] = [];

    const buildParticles = () => {
      const parent = canvas.parentElement;
      const w = Math.min(parent?.clientWidth || window.innerWidth, 640);
      const h = Math.max(260, Math.min(340, window.innerHeight * 0.4));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen canvas to sample typography coordinates
      const off = document.createElement("canvas");
      off.width = Math.floor(w);
      off.height = Math.floor(h);
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, off.width, off.height);
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";

      const maxTextWidth = off.width * 0.88;
      let line1Size = Math.max(22, Math.min(38, w * 0.088));
      octx.font = `700 ${line1Size}px "Playfair Display", Georgia, serif`;
      const measured1 = octx.measureText(line1).width;
      if (measured1 > maxTextWidth) {
        line1Size = Math.max(18, Math.floor(line1Size * (maxTextWidth / measured1)));
        octx.font = `700 ${line1Size}px "Playfair Display", Georgia, serif`;
      }
      octx.fillText(line1, off.width / 2, off.height * 0.36);

      let line2Size = Math.max(30, Math.min(60, w * 0.132));
      octx.font = `700 ${line2Size}px "Playfair Display", Georgia, serif`;
      const measured2 = octx.measureText(line2).width;
      if (measured2 > maxTextWidth) {
        line2Size = Math.max(22, Math.floor(line2Size * (maxTextWidth / measured2)));
        octx.font = `700 ${line2Size}px "Playfair Display", Georgia, serif`;
      }
      octx.fillText(line2, off.width / 2, off.height * 0.62);

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const gap = w < 420 ? 3 : 4;
      const targets: { x: number; y: number }[] = [];

      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          const alpha = img[(y * off.width + x) * 4 + 3];
          if (alpha > 130) {
            targets.push({ x, y });
          }
        }
      }

      // Cap particle count nicely for buttery 60fps mobile performance
      const maxParticles = 1450;
      const stride = Math.max(1, Math.ceil(targets.length / maxParticles));
      const chosen: MorphSpark[] = [];

      for (let i = 0; i < targets.length; i += stride) {
        const t = targets[i];
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * Math.max(w, h) * 0.65;
        chosen.push({
          x: w / 2 + Math.cos(angle) * dist,
          y: h / 2 + Math.sin(angle) * dist,
          tx: t.x,
          ty: t.y,
          vx: 0,
          vy: 0,
          size: 1.2 + Math.random() * 1.65,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          phase: Math.random() * Math.PI * 2,
          delay: Math.floor(Math.random() * 48),
        });
      }

      sparks = chosen;
    };

    buildParticles();
    const handleResize = () => buildParticles();
    window.addEventListener("resize", handleResize);

    const timer = window.setTimeout(() => setFormed(true), 2100);
    let rafId = 0;
    let tick = 0;

    const animate = () => {
      tick += 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const swirl = swirlRef.current;
      if (swirl) {
        for (const p of sparks) {
          const dx = p.x - swirl.x;
          const dy = p.y - swirl.y;
          const d = Math.hypot(dx, dy);
          if (d < 120 && d > 0.1) {
            const force = ((120 - d) / 120) * 14;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }
        swirlRef.current = null;
      }

      for (const p of sparks) {
        if (tick < p.delay) {
          p.phase += 0.05;
          ctx.globalAlpha = 0.25;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx = p.vx * 0.82 + dx * 0.072;
        p.vy = p.vy * 0.82 + dy * 0.072;
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.075;

        const shimmer = 0.72 + Math.sin(p.phase) * 0.28;
        ctx.globalAlpha = shimmer;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Subtle bright core glint on occasional particles
        if (shimmer > 0.94 && p.size > 1.9) {
          ctx.fillStyle = "#FFFDF5";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [line1, line2]);

  const handleSwirl = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    swirlRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  return (
    <div className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-between px-4 pt-20 pb-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#FFE49E]/80 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Stardust Wish
        </span>
      </motion.div>

      {/* Canvas sparkle text centerpiece */}
      <div className="relative flex w-full max-w-[640px] flex-col items-center justify-center">
        {/* Soft radiant glow behind the sparkles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-1/2 h-44 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(246,196,83,0.2)_0%,rgba(216,27,96,0.1)_48%,transparent_75%)] blur-xl"
        />

        {/* Screen-reader accessible heading */}
        <h2 className="sr-only">
          {line1} {line2}
        </h2>

        <canvas
          ref={canvasRef}
          onPointerDown={handleSwirl}
          className="relative z-10 cursor-pointer touch-none"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: formed ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="mt-3 text-center text-xs text-[#FFE49E]/75"
        >
          Tap the sparkles to swirl them ✨
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <button
          id="sparkle-next-btn"
          type="button"
          onClick={onNext}
          className="btn-festive inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold tracking-wide text-[#FFF9EC] transition-transform hover:scale-[1.03]"
        >
          Read your note →
        </button>
      </motion.div>
    </div>
  );
}
