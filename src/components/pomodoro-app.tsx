"use client";

import { usePomodoro } from "@/hooks/use-pomodoro";
import { MODE_META } from "@/types/pomodoro";
import { ModeTabs } from "./mode-tabs";
import { TimerRing } from "./timer-ring";
import { Controls } from "./controls";
import { SessionTracker } from "./session-tracker";
import { SettingsPanel } from "./settings-panel";
import { Timer } from "lucide-react";

export function PomodoroApp() {
  const pomo = usePomodoro();
  const color = MODE_META[pomo.mode].color;

  return (
    <div className="mx-auto w-full max-w-sm px-4 py-10 sm:py-14">
      <header className="mb-6 text-center">
        <div
          className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"
          style={{ background: color, transition: "background 0.3s ease" }}
        >
          <Timer size={24} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          FocusFlow
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A Pomodoro timer to help you focus.
        </p>
      </header>

      <div className="flex flex-col gap-6">
        <ModeTabs mode={pomo.mode} onChange={pomo.switchMode} />

        <TimerRing
          secondsLeft={pomo.secondsLeft}
          progress={pomo.progress}
          color={color}
          label={MODE_META[pomo.mode].label}
          running={pomo.running}
        />

        <Controls
          running={pomo.running}
          color={color}
          onToggle={pomo.toggle}
          onReset={pomo.reset}
        />

        <SessionTracker
          sessions={pomo.sessions}
          perCycle={pomo.sessionsBeforeLongBreak}
          onReset={pomo.resetSessions}
        />

        <SettingsPanel settings={pomo.settings} onChange={pomo.updateSettings} />
      </div>

      <footer className="mt-8 text-center text-xs text-muted-foreground">
        Built with Next.js, TypeScript &amp; Tailwind CSS
      </footer>
    </div>
  );
}
