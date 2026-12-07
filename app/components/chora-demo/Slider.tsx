"use client";

import { capturePointer } from "./capture";
import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type SliderProps = {
  /** 0–100 */
  value: number;
  onChange: (value: number) => void;
  label: string;
  style?: CSSProperties;
  trackHeight?: number;
  knobWidth?: number;
  knobHeight?: number;
  fill?: string;
  track?: string;
};

const KEY_STEP = 5;
const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Draggable bar used for volume and music progress. Works at any CSS scale. */
export function Slider({
  value,
  onChange,
  label,
  style,
  trackHeight = 4,
  knobWidth = 22,
  knobHeight = 14,
  fill = "#0a84ff",
  track = "#2a2a2c",
}: SliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function setFromPointer(event: PointerEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    onChange(clamp(((event.clientX - rect.left) / rect.width) * 100));
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") onChange(clamp(value + KEY_STEP));
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") onChange(clamp(value - KEY_STEP));
    else return;
    event.preventDefault();
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        dragging.current = true;
        capturePointer(event.currentTarget, event.pointerId);
        setFromPointer(event);
      }}
      onPointerMove={(event) => dragging.current && setFromPointer(event)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      className="absolute cursor-pointer touch-none outline-none focus-visible:[&>div:last-child]:ring-2 focus-visible:[&>div:last-child]:ring-white/70"
      style={{ ...style, height: knobHeight }}
    >
      <div
        className="absolute inset-x-0 rounded-full"
        style={{ top: (knobHeight - trackHeight) / 2, height: trackHeight, background: track }}
      />
      <div
        className="absolute left-0 rounded-full"
        style={{ top: (knobHeight - trackHeight) / 2, height: trackHeight, width: `${value}%`, background: fill }}
      />
      <div
        className="absolute rounded-full bg-white"
        style={{
          top: 0,
          width: knobWidth,
          height: knobHeight,
          left: `calc(${value}% - ${(value / 100) * knobWidth}px)`,
        }}
      />
    </div>
  );
}
