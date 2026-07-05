"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocalStorage } from "./use-local-storage";
import { playBeep } from "@/lib/utils";
import {
  DEFAULT_SETTINGS,
  SESSIONS_BEFORE_LONG_BREAK,
  type Mode,
  type Settings,
} from "@/types/pomodoro";

/**
 * All Pomodoro logic in one place:
 * - the countdown (a 1-second interval that runs only while `running`)
 * - switching modes (focus / short / long) which resets the clock
 * - counting completed focus sessions
 * - persisting the user's custom durations
 */
export function usePomodoro() {
  const { value: settings, setValue: setSettings } = useLocalStorage<Settings>(
    "pomodoro-settings",
    DEFAULT_SETTINGS,
  );
  const { value: sessions, setValue: setSessions } = useLocalStorage<number>(
    "pomodoro-sessions",
    0,
  );

  const [mode, setMode] = useState<Mode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SETTINGS.focus * 60);
  const [running, setRunning] = useState(false);

  const durationFor = useCallback(
    (m: Mode) => settings[m] * 60,
    [settings],
  );

  // Keep the clock in sync with the selected mode / settings while paused.
  useEffect(() => {
    if (!running) setSecondsLeft(durationFor(mode));
  }, [mode, settings, durationFor, running]);

  // The countdown interval — only alive while running.
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Session finished.
          clearInterval(intervalRef.current!);
          setRunning(false);
          playBeep();
          if (mode === "focus") setSessions((s) => s + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, mode, setSessions]);

  const total = durationFor(mode);
  const progress = total === 0 ? 0 : (total - secondsLeft) / total;

  const switchMode = (next: Mode) => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(durationFor(next));
  };

  const toggle = () => {
    // Restart a finished timer if the user presses start at 0.
    if (secondsLeft === 0) setSecondsLeft(total);
    setRunning((r) => !r);
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(total);
  };

  const updateSettings = (next: Settings) => setSettings(next);
  const resetSessions = () => setSessions(0);

  return {
    mode,
    secondsLeft,
    running,
    progress,
    sessions,
    settings,
    sessionsBeforeLongBreak: SESSIONS_BEFORE_LONG_BREAK,
    switchMode,
    toggle,
    reset,
    updateSettings,
    resetSessions,
  };
}
