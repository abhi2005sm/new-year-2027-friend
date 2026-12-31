import Link from "next/link";
import { Sparkles } from "lucide-react";
import { COUSINS, getCousinSlugs, SITE_CONFIG } from "@/lib/config";

export default function HomePage() {
  const slugs = getCousinSlugs();

  return (
    <main className="festive-sky relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-12 text-center">
      {/* Subtle ambient glow halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,196,83,0.18)_0%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/2 h-72 w-72 translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,27,96,0.18)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 flex w-full max-w-[420px] flex-col items-center">
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#FFE49E]/85 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          {SITE_CONFIG.festivalLabel}
        </div>

        <h1 className="font-display gold-shimmer gold-glow-text text-5xl font-bold tracking-tight sm:text-6xl">
          {SITE_CONFIG.year}
        </h1>

        <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-[#FFF6E5]/85">
          Open your personal celebration door below for a warm, joyful festival
          welcome.
        </p>

        <div className="mt-8 w-full max-w-[280px]">
          <Link
            href={`/cousin/${slugs[0]}/`}
            className="glass-festive group flex flex-col items-center gap-2 rounded-2xl px-6 py-7 transition duration-300 hover:-translate-y-0.5 hover:border-[#F6C453]/65"
          >
            <Sparkles className="h-5 w-5 text-[#F6C453] transition-transform group-hover:scale-110" />
            <span className="font-display text-2xl font-bold text-[#FFF6E5]">
              {COUSINS[slugs[0]].name}
            </span>
            <span className="text-xs font-medium tracking-wider text-[#FFE49E]/75 uppercase">
              Open greeting →
            </span>
          </Link>
        </div>

        <p className="font-hand mt-7 text-xl text-[#FFE49E]/90">
          With warm wishes from {SITE_CONFIG.sender}
        </p>
      </div>
    </main>
  );
}
