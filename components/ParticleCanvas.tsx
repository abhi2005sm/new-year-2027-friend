"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

export type ParticleMode =
  | "ambient"
  | "petals"
  | "sparkles"
  | "confetti"
  | "fireworks";

export interface ParticleCanvasHandle {
  triggerPetals: (count?: number) => void;
  triggerConfettiBurst: (xRatio?: number, yRatio?: number, count?: number) => void;
  triggerBurstAtPx: (x: number, y: number, colors?: string[], count?: number) => void;
  triggerFirework: (xPx?: number, yPx?: number) => void;
  clear: () => void;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  alpha: number;
  shape: "oval" | "teardrop";
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  twinkle?: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  color: string;
  gravity: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface StarDot {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

const PETAL_COLORS = [
  "#F58A07",
  "#FF9F1C",
  "#FFB347",
  "#D81B60",
  "#EC407A",
  "#F6C453",
];

const FESTIVE_COLORS = [
  "#F6C453",
  "#FFE49E",
  "#F58A07",
  "#FF9F1C",
  "#D81B60",
  "#F06292",
  "#FFF6E5",
];

const ParticleCanvas = forwardRef<
  ParticleCanvasHandle,
  {
    mode: ParticleMode;
    onFireworkBoom?: () => void;
    className?: string;
  }
>(function ParticleCanvas({ mode, onFireworkBoom, className = "" }, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<ParticleMode>(mode);
  const boomCbRef = useRef(onFireworkBoom);

  const petalsRef = useRef<Petal[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);
  const starsRef = useRef<StarDot[]>([]);
  const sizeRef = useRef({ w: 390, h: 844 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    boomCbRef.current = onFireworkBoom;
  }, [onFireworkBoom]);

  const spawnPetal = (w: number, h: number, startTop = true): Petal => ({
    x: Math.random() * w,
    y: startTop ? -20 - Math.random() * h * 0.25 : Math.random() * h * 0.4,
    vx: (Math.random() - 0.5) * 0.8,
    vy: 1.1 + Math.random() * 1.9,
    size: 6 + Math.random() * 7.5,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.08,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.018 + Math.random() * 0.025,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: 0.82 + Math.random() * 0.18,
    shape: Math.random() > 0.4 ? "teardrop" : "oval",
  });

  const explodeAt = (x: number, y: number, primaryColor?: string) => {
    const palette = primaryColor
      ? [primaryColor, "#FFE49E", "#FFF6E5", FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)]]
      : FESTIVE_COLORS;
    const count = 48 + Math.floor(Math.random() * 26);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 1.6 + Math.random() * 4.4;
      const color = palette[Math.floor(Math.random() * palette.length)];
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        size: 1.6 + Math.random() * 2.4,
        color,
        gravity: 0.045,
        drag: 0.968,
        twinkle: Math.random() > 0.55,
      });
    }

    // Inner golden core sparkle ring
    for (let i = 0; i < 16; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 1.9;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 28 + Math.random() * 20,
        size: 2.2 + Math.random() * 1.5,
        color: "#FFF6E5",
        gravity: 0.02,
        drag: 0.95,
      });
    }

    boomCbRef.current?.();
  };

  useImperativeHandle(ref, () => ({
    triggerPetals(count = 68) {
      const { w, h } = sizeRef.current;
      for (let i = 0; i < count; i++) {
        petalsRef.current.push(spawnPetal(w, h, i > 18));
      }
    },
    triggerConfettiBurst(xRatio = 0.5, yRatio = 0.52, count = 75) {
      const { w, h } = sizeRef.current;
      const cx = w * xRatio;
      const cy = h * yRatio;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
        const speed = 3.2 + Math.random() * 6.8;
        confettiRef.current.push({
          x: cx + (Math.random() - 0.5) * 26,
          y: cy + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed * (Math.random() * 0.6 + 0.7),
          vy: Math.sin(angle) * speed - Math.random() * 2.4,
          w: 5 + Math.random() * 6,
          h: 3 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          color: FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)],
          gravity: 0.14,
          alpha: 1,
          life: 0,
          maxLife: 110 + Math.random() * 65,
        });
      }
    },
    triggerBurstAtPx(x, y, colors = FESTIVE_COLORS, count = 42) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.8 + Math.random() * 5.2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        if (i % 2 === 0) {
          confettiRef.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.5,
            w: 5 + Math.random() * 5,
            h: 3 + Math.random() * 3.5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.28,
            color,
            gravity: 0.13,
            alpha: 1,
            life: 0,
            maxLife: 65 + Math.random() * 40,
          });
        } else {
          sparksRef.current.push({
            x,
            y,
            vx: Math.cos(angle) * (speed * 0.9),
            vy: Math.sin(angle) * (speed * 0.9) - 0.8,
            life: 0,
            maxLife: 32 + Math.random() * 22,
            size: 1.8 + Math.random() * 2,
            color,
            gravity: 0.05,
            drag: 0.95,
            twinkle: true,
          });
        }
      }
    },
    triggerFirework(xPx, yPx) {
      const { w, h } = sizeRef.current;
      const targetX = xPx ?? w * (0.14 + Math.random() * 0.72);
      const targetY = yPx ?? h * (0.12 + Math.random() * 0.34);
      const color = FESTIVE_COLORS[Math.floor(Math.random() * 6)];
      if (xPx !== undefined && yPx !== undefined) {
        explodeAt(xPx, yPx, color);
      } else {
        rocketsRef.current.push({
          x: targetX + (Math.random() - 0.5) * 50,
          y: h + 12,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -(7.2 + Math.random() * 2.8),
          targetY,
          color,
          trail: [],
        });
      }
    },
    clear() {
      petalsRef.current = [];
      sparksRef.current = [];
      confettiRef.current = [];
      rocketsRef.current = [];
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { w, h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-seed delicate ambient stars
      const starCount = Math.min(64, Math.max(36, Math.floor((w * h) / 9500)));
      starsRef.current = Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.85,
        r: 0.7 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.014 + Math.random() * 0.022,
        color:
          Math.random() > 0.75
            ? "#FFE49E"
            : Math.random() > 0.5
              ? "#F6C453"
              : "#FFF6E5",
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 1;
      const { w, h } = sizeRef.current;
      const currentMode = modeRef.current;
      ctx.clearRect(0, 0, w, h);

      // 1. Twinkling background stars
      for (const s of starsRef.current) {
        s.phase += s.speed;
        const alpha = 0.22 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.58;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Ambient mode spawns
      if (
        (currentMode === "sparkles" || currentMode === "ambient") &&
        tick % 14 === 0 &&
        sparksRef.current.length < 48
      ) {
        sparksRef.current.push({
          x: Math.random() * w,
          y: h * (0.15 + Math.random() * 0.85),
          vx: (Math.random() - 0.5) * 0.35,
          vy: -(0.35 + Math.random() * 0.55),
          life: 0,
          maxLife: 110 + Math.random() * 60,
          size: 1.2 + Math.random() * 1.9,
          color: Math.random() > 0.3 ? "#F6C453" : "#FFB347",
          gravity: -0.002,
          drag: 0.998,
          twinkle: true,
        });
      }

      if (currentMode === "petals" && tick % 8 === 0 && petalsRef.current.length < 95) {
        petalsRef.current.push(spawnPetal(w, h, true));
      }

      if (currentMode === "fireworks") {
        // Launch steady joyful fireworks
        if (tick % 46 === 10 || (tick % 110 === 0 && rocketsRef.current.length < 3)) {
          const targetX = w * (0.14 + Math.random() * 0.72);
          const targetY = h * (0.12 + Math.random() * 0.32);
          rocketsRef.current.push({
            x: targetX + (Math.random() - 0.5) * 40,
            y: h + 10,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -(7.2 + Math.random() * 2.5),
            targetY,
            color: FESTIVE_COLORS[Math.floor(Math.random() * 6)],
            trail: [],
          });
        }
        // Gentle celebratory confetti drift
        if (tick % 7 === 0 && confettiRef.current.length < 75) {
          confettiRef.current.push({
            x: Math.random() * w,
            y: -12,
            vx: (Math.random() - 0.5) * 1.1,
            vy: 1.5 + Math.random() * 1.6,
            w: 5 + Math.random() * 5,
            h: 2.5 + Math.random() * 3.5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.12,
            color: FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)],
            gravity: 0.008,
            alpha: 0.92,
            life: 0,
            maxLife: 240,
          });
        }
      }

      if (currentMode === "confetti" && tick % 6 === 0 && confettiRef.current.length < 70) {
        confettiRef.current.push({
          x: Math.random() * w,
          y: -12,
          vx: (Math.random() - 0.5) * 1.2,
          vy: 1.4 + Math.random() * 1.5,
          w: 5 + Math.random() * 5,
          h: 2.5 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.12,
          color: FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)],
          gravity: 0.01,
          alpha: 0.85,
          life: 0,
          maxLife: 220,
        });
      }

      // 3. Update & draw rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        // Draw rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.globalAlpha = (t / r.trail.length) * 0.65;
          ctx.fillStyle = "#FFE49E";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 + (t / r.trail.length) * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (r.y <= r.targetY || r.vy >= -1.2) {
          explodeAt(r.x, r.y, r.color);
          rocketsRef.current.splice(i, 1);
        }
      }

      // 4. Update & draw petals
      for (let i = petalsRef.current.length - 1; i >= 0; i--) {
        const p = petalsRef.current[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 1.2;
        p.y += p.vy;
        p.rot += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.swayPhase * 1.3) * 0.4 + 0.6);
        ctx.globalAlpha = p.alpha * (p.y > h - 80 ? Math.max(0, (h - p.y) / 80) : 1);
        ctx.fillStyle = p.color;

        ctx.beginPath();
        if (p.shape === "teardrop") {
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.78,
            -p.size * 0.35,
            p.size * 0.68,
            p.size * 0.8,
            0,
            p.size * 0.9
          );
          ctx.bezierCurveTo(
            -p.size * 0.68,
            p.size * 0.8,
            -p.size * 0.78,
            -p.size * 0.35,
            0,
            -p.size
          );
        } else {
          ctx.ellipse(0, 0, p.size * 0.68, p.size * 0.44, 0, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();

        if (p.y > h + 30) {
          petalsRef.current.splice(i, 1);
        }
      }

      // 5. Update & draw confetti
      for (let i = confettiRef.current.length - 1; i >= 0; i--) {
        const c = confettiRef.current[i];
        c.life += 1;
        c.vx *= 0.985;
        c.vy += c.gravity;
        c.x += c.vx + Math.sin(c.life * 0.08) * 0.45;
        c.y += c.vy;
        c.rot += c.vRot;

        const fade =
          c.life > c.maxLife * 0.7
            ? 1 - (c.life - c.maxLife * 0.7) / (c.maxLife * 0.3)
            : 1;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = Math.max(0, c.alpha * fade);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();

        if (c.life >= c.maxLife || c.y > h + 24) {
          confettiRef.current.splice(i, 1);
        }
      }

      // 6. Update & draw sparks
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.life += 1;
        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;
        s.x += s.vx;
        s.y += s.vy;

        const progress = s.life / s.maxLife;
        let alpha = 1 - progress;
        if (s.twinkle) {
          alpha *= 0.65 + 0.35 * Math.sin(s.life * 0.45);
        }
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fill();

        if (s.life >= s.maxLife) {
          sparksRef.current.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 ${className}`}
    />
  );
});

export default ParticleCanvas;
