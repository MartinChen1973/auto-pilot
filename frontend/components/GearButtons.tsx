"use client";

import type { Gear } from "@/lib/api";

interface GearButtonsProps {
  currentGear: Gear;
  onSelect: (gear: Gear) => void;
  disabled?: boolean;
}

const GEARS: Gear[] = ["P", "R", "N", "D"];

/**
 * Virtual gear shift buttons with active state highlighting.
 */
export default function GearButtons({
  currentGear,
  onSelect,
  disabled = false,
}: GearButtonsProps) {
  return (
    <div className="flex gap-3">
      {GEARS.map((gear) => {
        const isActive = gear === currentGear;
        return (
          <button
            key={gear}
            type="button"
            onClick={() => onSelect(gear)}
            disabled={disabled}
            className={`
              flex h-16 w-16 items-center justify-center rounded-xl font-mono text-xl font-bold
              transition-all duration-200
              ${
                isActive
                  ? "bg-emerald-500 text-zinc-900 shadow-[0_0_20px_rgba(52,211,153,0.5)] ring-2 ring-emerald-400/60"
                  : "bg-zinc-700/80 text-zinc-400 hover:bg-zinc-600/90 hover:text-zinc-200"
              }
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-zinc-700/80
            `}
          >
            {gear}
          </button>
        );
      })}
    </div>
  );
}
