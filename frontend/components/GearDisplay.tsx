"use client";

import type { Gear } from "@/lib/api";

interface GearDisplayProps {
  gear: Gear;
}

/**
 * Premium LCD-style gear indicator with glow and smooth transition.
 */
export default function GearDisplay({ gear }: GearDisplayProps) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* ⬇️ Outer frame - instrument cluster aesthetic */}
      <div className="relative flex h-40 w-40 items-center justify-center rounded-2xl border-2 border-zinc-700/80 bg-zinc-900/95 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
        {/* ⬇️ Subtle inner border glow */}
        <div className="absolute inset-2 rounded-xl border border-emerald-500/20" />
        {/* ⬇️ Central gear letter - 7-segment / LCD style */}
        <span
          key={gear}
          className="gear-letter font-mono text-8xl font-bold tabular-nums tracking-wider text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.4)]"
          style={{
            textShadow:
              "0 0 10px rgba(52,211,153,0.6), 0 0 30px rgba(52,211,153,0.3)",
          }}
        >
          {gear}
        </span>
      </div>
      <p className="mt-3 text-sm font-medium uppercase tracking-widest text-zinc-500">
        Current Gear
      </p>
    </div>
  );
}
