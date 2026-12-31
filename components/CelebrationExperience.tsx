"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import type { CousinConfig } from "@/lib/config";
import { festiveAudio } from "@/lib/audio";
import ParticleCanvas, {
  type ParticleCanvasHandle,
  type ParticleMode,
} from "@/components/ParticleCanvas";
import SceneDoor from "@/components/scenes/SceneDoor";
import SceneRangoli from "@/components/scenes/SceneRangoli";
import SceneSparkleName from "@/components/scenes/SceneSparkleName";
import SceneMessage from "@/components/scenes/SceneMessage";
import SceneGiftBox from "@/components/scenes/SceneGiftBox";
import SceneBalloons from "@/components/scenes/SceneBalloons";
import SceneFinale from "@/components/scenes/SceneFinale";

interface CelebrationExperienceProps {
  cousin: CousinConfig;
  year: string;
}

const TOTAL_SCENES = 7;

export default function CelebrationExperience({
  cousin,
  year,
}: CelebrationExperienceProps) {
  const [scene, setScene] = useState(0);
  const [muted, setMuted] = useState(false);
  const [petalShowerActive, setPetalShowerActive] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const canvasRef = useRef<ParticleCanvasHandle | null>(null);

  // Stop audio neatly if user navigates away
  useEffect(() => {
    return () => {
      festiveAudio.stop();
    };
  }, []);

  const particleMode: ParticleMode = (() => {
    if (scene === 0 && petalShowerActive) return "petals";
    if (scene === 6) return "fireworks";
    if (scene === 1 || scene === 2 || scene === 3) return "sparkles";
    return "ambient";
  })();

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      festiveAudio.setMuted(next);
      return next;
    });
  }, []);

  const handleDoorEnterStart = useCallback(() => {
    // Starts soft festive music right after the very first tap
    festiveAudio.start().catch(() => {});
    festiveAudio.playDoorOpen();
    setPetalShowerActive(true);
    canvasRef.current?.triggerPetals(82);
  }, []);

  const handleDoorComplete = useCallback(() => {
    setPetalShowerActive(false);
    setScene(1);
  }, []);

  const handleGiftBurst = useCallback(() => {
    canvasRef.current?.triggerConfettiBurst(0.5, 0.48, 88);
  }, []);

  const handleBalloonPopBurst = useCallback(
    (x: number, y: number, color: string) => {
      canvasRef.current?.triggerBurstAtPx(
        x,
        y,
        [color, "#FFE49E", "#FFF6E5", "#F58A07", "#D81B60"],
        44
      );
    },
    []
  );

  const handleLaunchFirework = useCallback((xPx?: number, yPx?: number) => {
    canvasRef.current?.triggerFirework(xPx, yPx);
  }, []);

  const handleReplay = useCallback(() => {
    canvasRef.current?.clear();
    setPetalShowerActive(false);
    setScene(0);
    setReplayKey((k) => k + 1);
    festiveAudio.restart();
  }, []);

  return (
    <main className="festive-sky relative min-h-dvh w-full overflow-hidden">
      {/* Shared high-DPI canvas for stars, petals, sparkles, confetti, fireworks */}
      <ParticleCanvas
        ref={canvasRef}
        mode={particleMode}
        onFireworkBoom={() => {
          if (scene === 6) {
            festiveAudio.playFireworkPop();
          }
        }}
      />

      {/* Minimal persistent top control bar — reserved safe band so nothing covers text */}
      <header className="fixed top-0 right-0 left-0 z-40 flex items-center justify-between px-3.5 pt-3 pb-2 sm:px-5">
        <button
          id="replay-btn"
          type="button"
          onClick={handleReplay}
          aria-label="Replay celebration from the start"
          title="Replay"
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#F6C453]/30 bg-[#0B1230]/75 px-3 text-xs font-semibold text-[#FFE49E] backdrop-blur-md transition hover:border-[#F6C453]/70 hover:bg-[#161D46]/90"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Replay</span>
        </button>

        {/* Delicate 7-step scene dots */}
        <nav
          aria-label="Celebration scenes"
          className="flex items-center gap-1.5 rounded-full border border-[#F6C453]/22 bg-[#0B1230]/70 px-3 py-2 backdrop-blur-md"
        >
          {Array.from({ length: TOTAL_SCENES }, (_, i) => {
            const active = i === scene;
            const visited = i < scene;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Go to scene ${i + 1}`}
                aria-current={active ? "step" : undefined}
                onClick={() => {
                  if (i === 0) {
                    handleReplay();
                  } else {
                    festiveAudio.start().catch(() => {});
                    setPetalShowerActive(false);
                    setScene(i);
                  }
                }}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  active
                    ? "w-5 bg-[#F6C453] shadow-[0_0_8px_rgba(246,196,83,0.85)]"
                    : visited
                      ? "w-2 bg-[#F58A07]/85"
                      : "w-2 bg-[#FFE49E]/28 hover:bg-[#FFE49E]/55"
                }`}
              />
            );
          })}
        </nav>

        <button
          id="mute-btn"
          type="button"
          onClick={handleToggleMute}
          aria-label={muted ? "Unmute festive music" : "Mute festive music"}
          title={muted ? "Unmute" : "Mute"}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#F6C453]/30 bg-[#0B1230]/75 px-3 text-xs font-semibold text-[#FFE49E] backdrop-blur-md transition hover:border-[#F6C453]/70 hover:bg-[#161D46]/90"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#F06292]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">{muted ? "Muted" : "Sound"}</span>
        </button>
      </header>

      {/* Active scene with smooth festive cross-fade */}
      <AnimatePresence mode="wait">
        <motion.section
          key={`${replayKey}-scene-${scene}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 min-h-dvh w-full"
        >
          {scene === 0 && (
            <SceneDoor
              name={cousin.name}
              welcomeTitle={cousin.welcomeTitle}
              onEnterStart={handleDoorEnterStart}
              onComplete={handleDoorComplete}
            />
          )}
          {scene === 1 && <SceneRangoli onNext={() => setScene(2)} />}
          {scene === 2 && (
            <SceneSparkleName
              line1={cousin.sparkleLine1}
              line2={cousin.sparkleLine2}
              onNext={() => setScene(3)}
            />
          )}
          {scene === 3 && (
            <SceneMessage
              message={cousin.message}
              signOff={cousin.signOff}
              from={cousin.from}
              onNext={() => setScene(4)}
            />
          )}
          {scene === 4 && (
            <SceneGiftBox
              photos={cousin.photos}
              onBurst={handleGiftBurst}
              onNext={() => setScene(5)}
            />
          )}
          {scene === 5 && (
            <SceneBalloons
              wishes={cousin.balloonWishes}
              onPopBurst={handleBalloonPopBurst}
              onNext={() => setScene(6)}
            />
          )}
          {scene === 6 && (
            <SceneFinale
              name={cousin.name}
              year={year}
              finaleLine={cousin.finaleLine}
              from={cousin.from}
              onLaunchFirework={handleLaunchFirework}
              onReplay={handleReplay}
            />
          )}
        </motion.section>
      </AnimatePresence>
    </main>
  );
}
