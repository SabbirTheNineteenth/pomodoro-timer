# FocusFlow — Pomodoro Timer

A Pomodoro focus timer built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. Work in focused intervals, take breaks, and track your completed sessions.

## Features

- Three modes: Focus, Short Break, Long Break
- Large circular countdown ring (SVG) with live progress
- Start / pause / reset controls
- Session tracker — dots fill as you complete focus sessions
- Adjustable durations for each mode (saved in your browser)
- Gentle audio chime when a session ends (Web Audio API)
- Fully responsive dark UI

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:3006
```

## How it works

- `usePomodoro` (`src/hooks/use-pomodoro.ts`) holds all the logic: a 1-second interval drives the countdown, switching modes resets the clock, and completed focus sessions are counted.
- The circular progress is drawn with an SVG `<circle>` using `stroke-dasharray` / `stroke-dashoffset` (`src/components/timer-ring.tsx`).
- Custom durations and the session count persist via a reusable `useLocalStorage` hook.

## Customization

Change default durations and the sessions-per-cycle in `src/types/pomodoro.ts`.
