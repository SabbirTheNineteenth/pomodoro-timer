"use client";

import { MODE_META, type Mode } from "@/types/pomodoro";
import { cn } from "@/lib/utils";

interface ModeTabsProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

const MODES: Mode[] = ["focus", "short", "long"];

export function ModeTabs({ mode, onChange }: ModeTabsProps) {
  return (
    <div
      className="flex rounded-xl bg-muted p-1"
      role="tablist"
      aria-label="Timer mode"
    >
      {MODES.map((m) => {
        const active = mode === m;
        return (
          <button
            key={m}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(m)}
            className={cn(
              "flex-1 rounded-lg px-2 py-2 text-xs font-medium transition-colors sm:text-sm",
              active
                ? "bg-background text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            style={active ? { color: MODE_META[m].color } : undefined}
          >
            {MODE_META[m].label}
          </button>
        );
      })}
    </div>
  );
}
