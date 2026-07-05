export type Mode = "focus" | "short" | "long";

export interface Settings {
  focus: number; // minutes
  short: number;
  long: number;
}

export const DEFAULT_SETTINGS: Settings = {
  focus: 25,
  short: 5,
  long: 15,
};

/** Display info per mode. `color` is a CSS variable name from globals.css. */
export const MODE_META: Record<
  Mode,
  { label: string; color: string }
> = {
  focus: { label: "Focus", color: "var(--focus)" },
  short: { label: "Short Break", color: "var(--short)" },
  long: { label: "Long Break", color: "var(--long)" },
};

/** After how many focus sessions a long break is suggested. */
export const SESSIONS_BEFORE_LONG_BREAK = 4;
