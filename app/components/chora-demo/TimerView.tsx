"use client";

import { useEffect, useState } from "react";
import { HistoryIcon } from "./icons";

const PRESETS = [
  { label: "1m", seconds: 60, x: 267 },
  { label: "5m", seconds: 300, x: 310 },
  { label: "10m", seconds: 600, x: 355 },
  { label: "25m", seconds: 1500, x: 405 },
  { label: "30m", seconds: 1800, x: 456 },
  { label: "2:30", seconds: 150, x: 531 },
  { label: "45s", seconds: 45, x: 580 },
] as const;

const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const DEFAULT_SECONDS = 1500;
/** Opens mid-countdown, as in the app (20:33 left), so the ring reads at a glance. */
const INITIAL_ELAPSED = 267;
const STOPWATCH_LAP_RING = 60;

type Mode = "timer" | "stopwatch";

const format = (total: number) => {
  const whole = Math.max(0, Math.ceil(total));
  return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
};

export function TimerView({ active }: { active: boolean }) {
  const [mode, setMode] = useState<Mode>("timer");
  const [length, setLength] = useState(DEFAULT_SECONDS);
  const [elapsed, setElapsed] = useState(INITIAL_ELAPSED);
  const [running, setRunning] = useState(false);

  const isTimer = mode === "timer";
  const done = isTimer && elapsed >= length;

  useEffect(() => {
    if (!running || !active) return;
    const startedAt = performance.now() - elapsed * 1000;
    const timer = window.setInterval(() => {
      const next = (performance.now() - startedAt) / 1000;
      if (isTimer && next >= length) {
        setElapsed(length);
        setRunning(false);
      } else {
        setElapsed(next);
      }
    }, 100);
    return () => window.clearInterval(timer);
    // `elapsed` is read once as the resume point; re-running per tick would reset it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, active, isTimer, length]);

  const shown = isTimer ? length - elapsed : elapsed;
  const progress = isTimer ? 1 - elapsed / length : (elapsed % STOPWATCH_LAP_RING) / STOPWATCH_LAP_RING;

  function reset() {
    setRunning(false);
    setElapsed(0);
  }
  function chooseLength(seconds: number) {
    setMode("timer");
    setLength(seconds);
    setElapsed(0);
    setRunning(false);
  }
  function chooseMode(next: Mode) {
    setMode(next);
    reset();
  }

  return (
    <>
      <div className="absolute flex overflow-hidden rounded-full bg-[#2a2a2c] text-[12px] font-bold" style={{ left: 287, top: 67, width: 146, height: 28 }} role="tablist">
        {(["timer", "stopwatch"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => chooseMode(m)}
            className={`w-1/2 rounded-full capitalize transition-colors duration-200 ${mode === m ? "bg-[#1d4a7a] text-white" : "text-[#8e8e93]"}`}
          >
            {m}
          </button>
        ))}
      </div>

      <svg className="absolute" style={{ left: 115, top: 96, width: 112, height: 112, overflow: "visible" }} viewBox="0 0 112 112" aria-hidden>
        <g transform="rotate(-90 56 56)" fill="none" strokeWidth="8" strokeLinecap="round">
          <circle cx="56" cy="56" r={RING_RADIUS} stroke="#2a2a2c" />
          <circle
            cx="56" cy="56" r={RING_RADIUS} stroke="#0a84ff"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE * (1 - Math.min(1, Math.max(0.001, progress)))}
          />
        </g>
      </svg>
      <p className="absolute w-[112px] text-center font-mono text-[24px] font-bold tabular-nums text-white" style={{ left: 115, top: 138 }} aria-live="off">
        {format(shown)}
      </p>

      {isTimer && (
        <span className="absolute -translate-x-1/2 text-[#8e8e93]" style={{ left: 495, top: 117 }} aria-hidden>
          <HistoryIcon />
        </span>
      )}
      {isTimer &&
        PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => chooseLength(preset.seconds)}
            className={`pressable absolute -translate-x-1/2 rounded-full text-[12px] font-bold ${
              length === preset.seconds ? "bg-[#0a4a8a] text-white" : "bg-[#2a2a2c] text-[#8e8e93]"
            }`}
            style={{ left: preset.x, top: 114, height: 22, minWidth: 36, padding: "0 8px" }}
          >
            {preset.label}
          </button>
        ))}

      <div className="absolute flex items-center justify-between" style={{ left: 359, top: 148, width: 132, height: 40 }}>
        <button type="button" aria-label="Reset" onClick={reset} className="pressable flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#2a2a2c] text-white">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v3h3" /></svg>
        </button>
        <button
          type="button"
          aria-label={running ? "Pause" : "Start"}
          onClick={() => (done ? reset() : setRunning((r) => !r))}
          className="pressable flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#0a84ff] text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d={running ? "M6 4h4v16H6V4Zm8 0h4v16h-4V4Z" : "M7 4.5v15l13-7.5-13-7.5Z"} />
          </svg>
        </button>
        <button type="button" aria-label="Back to default length" onClick={() => chooseLength(DEFAULT_SECONDS)} className="pressable flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#2a2a2c] text-white">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 3 2.5 6 6 9M3 6h6a4 4 0 0 1 0 8H7" /></svg>
        </button>
      </div>
    </>
  );
}
