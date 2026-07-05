"use client";

import { Play, Pause, RotateCcw } from "lucide-react";

interface ControlsProps {
  running: boolean;
  color: string;
  onToggle: () => void;
  onReset: () => void;
}

export function Controls({ running, color, onToggle, onReset }: ControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <button
        onClick={onToggle}
        aria-label={running ? "Pause" : "Start"}
        className="inline-flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lg transition-transform active:scale-95"
        style={{ background: color }}
      >
        {running ? <Pause size={26} /> : <Play size={26} className="ml-0.5" />}
      </button>

      <button
        onClick={onReset}
        aria-label="Reset"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-foreground"
      >
        <RotateCcw size={20} />
      </button>
    </div>
  );
}
