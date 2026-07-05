import { PomodoroApp } from "@/components/pomodoro-app";

export default function Home() {
  return (
    <main className="relative">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-20 blur-[100px]"
        style={{ background: "radial-gradient(circle, var(--focus), transparent 70%)" }}
        aria-hidden
      />
      <PomodoroApp />
    </main>
  );
}
