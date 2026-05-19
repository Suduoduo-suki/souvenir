"use client";

import { cn } from "@/lib/utils/cn";
import { SPACE_MODES, type SpaceMode } from "@/lib/utils/constants";

interface ModeSelectorProps {
  selected: SpaceMode;
  onSelect: (mode: SpaceMode) => void;
}

const colorBorders: Record<string, string> = {
  rose: "border-rose-300 bg-rose-50",
  lavender: "border-lavender-300 bg-lavender-50",
  warm: "border-warm-300 bg-warm-50",
  sky: "border-sky-300 bg-sky-50",
};

const defaultBorder = "border-warm-200 bg-white hover:border-rose-200";

export function ModeSelector({ selected, onSelect }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {SPACE_MODES.map(({ id, label, icon, color }) => {
        const isSelected = selected === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-2xl border-2 p-4 transition-all",
              isSelected ? colorBorders[color] : defaultBorder
            )}
          >
            <span className="text-3xl">{icon}</span>
            <span className={cn(
              "text-sm font-bold",
              isSelected ? "text-text-primary" : "text-text-secondary"
            )}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
