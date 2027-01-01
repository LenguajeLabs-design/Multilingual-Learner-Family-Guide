import type { CSSProperties } from "react";
import { WIDALevel } from "@/data/wida-content";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export function LevelSelector({ levels, selectedId, onSelect, labelId }: { levels: WIDALevel[], selectedId: number | null, onSelect: (id: 1|2|3|4|5|6) => void, labelId: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div role="group" aria-labelledby={labelId} className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
      {levels.map((level) => {
        const isSelected = level.id === selectedId;
        return (
          <motion.button
            type="button"
            key={level.id}
            data-level-id={level.id}
            style={{ "--card": level.id - 1 } as CSSProperties}
            onClick={() => onSelect(level.id as 1|2|3|4|5|6)}
            aria-pressed={isSelected}
            aria-label={`${level.id}: ${level.name}`}
            animate={prefersReducedMotion ? undefined : { y: isSelected ? -2 : 0, scale: isSelected ? 1.015 : 1 }}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.01 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 24, mass: 0.7 }}
            className={cn(
              "family-level-card min-h-[8.25rem] sm:min-h-36 md:min-h-[12.5rem] p-3 sm:p-4 rounded-[var(--radius-card)] border text-center flex flex-col items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98]",
              isSelected && "z-10"
            )}
          >
            <span className="family-level-number text-4xl sm:text-5xl md:text-6xl font-bold leading-none">
              {level.id}
            </span>
            <span className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
              {level.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
