"use client";

import { cn } from "@/lib/utils";

interface SessionTrackerProps {
  sessions: number;
  perCycle: number;
  onReset: () => void;
}

export function SessionTracker({
  sessions,
  perCycle,
  onReset,
}: SessionTrackerProps) {
  // Position within the current cycle (e.g. 3 of 4 before a long break).
  const inCycle = sessions % perCycle;
  const filled = inCycle === 0 && sessions > 0 ? perCycle : inCycle;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-2">
        {Array.from({ length: perCycle }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-colors",
              i < filled ? "bg-[color:var(--focus)]" : "bg-muted",
            )}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        {sessions} focus session{sessions === 1 ? "" : "s"} completed
        {sessions > 0 && (
          <button
            onClick={onReset}
            className="ml-2 underline-offset-2 transition-colors hover:text-foreground hover:underline"
          >
            reset
          </button>
        )}
      </p>
    </div>
  );
}
