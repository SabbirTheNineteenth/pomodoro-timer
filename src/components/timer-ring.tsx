"use client";

import { formatTime } from "@/lib/utils";

interface TimerRingProps {
  secondsLeft: number;
  progress: number; // 0..1 elapsed
  color: string; // CSS variable value
  label: string;
  running: boolean;
}

const SIZE = 260;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TimerRing({
  secondsLeft,
  progress,
  color,
  label,
  running,
}: TimerRingProps) {
  const offset = CIRCUMFERENCE * progress; // how much of the ring is "used"

  return (
    <div
      className="relative mx-auto"
      style={{ width: SIZE, height: SIZE }}
      role="timer"
      aria-label={`${label}, ${formatTime(secondsLeft)} remaining`}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="-rotate-90"
      >
        {/* Track */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={STROKE}
        />
        {/* Progress */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s ease" }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold tabular-nums tracking-tight">
          {formatTime(secondsLeft)}
        </span>
        <span
          className="mt-1 text-xs font-medium uppercase tracking-[0.2em]"
          style={{ color }}
        >
          {running ? label : secondsLeft === 0 ? "Done" : "Paused"}
        </span>
      </div>
    </div>
  );
}
