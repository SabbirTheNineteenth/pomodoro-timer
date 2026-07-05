"use client";

import { useState } from "react";
import { Settings2, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MODE_META, type Mode, type Settings } from "@/types/pomodoro";
import { cn } from "@/lib/utils";

interface SettingsPanelProps {
  settings: Settings;
  onChange: (settings: Settings) => void;
}

const MODES: Mode[] = ["focus", "short", "long"];

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const [open, setOpen] = useState(false);

  const update = (mode: Mode, delta: number) => {
    const next = Math.min(90, Math.max(1, settings[mode] + delta));
    onChange({ ...settings, [mode]: next });
  };

  return (
    <div className="glass rounded-2xl">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-5 py-3.5 text-sm font-medium"
      >
        <span className="inline-flex items-center gap-2">
          <Settings2 size={16} />
          Timer settings
        </span>
        <span className="text-xs text-muted-foreground">
          {open ? "Hide" : "Edit"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 px-5 pb-5 pt-1">
              {MODES.map((mode) => (
                <div
                  key={mode}
                  className="flex items-center justify-between gap-4"
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: MODE_META[mode].color }}
                  >
                    {MODE_META[mode].label}
                  </span>
                  <div className="flex items-center gap-1">
                    <Stepper
                      ariaLabel={`Decrease ${MODE_META[mode].label}`}
                      onClick={() => update(mode, -1)}
                    >
                      <Minus size={14} />
                    </Stepper>
                    <span className="w-14 text-center text-sm tabular-nums">
                      {settings[mode]} min
                    </span>
                    <Stepper
                      ariaLabel={`Increase ${MODE_META[mode].label}`}
                      onClick={() => update(mode, 1)}
                    >
                      <Plus size={14} />
                    </Stepper>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stepper({
  children,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "grid h-8 w-8 place-items-center rounded-lg bg-muted text-muted-foreground",
        "transition-colors hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
