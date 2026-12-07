"use client";

import { useRef, useState, type PointerEvent } from "react";
import { capturePointer } from "./capture";
import { ChevronIcon } from "./icons";

const GRID_LEFT = 44;
const PX_PER_MIN = 112 / 60;
const DAY_START_MIN = 9 * 60;
const DAY_END_MIN = 15 * 60;
const SNAP_MIN = 15;
const NOW_X = 342;
const HOURS = ["9am", "10am", "11am", "12pm", "1pm", "2pm"] as const;
const ROW_Y = [115, 149] as const;

type CalEvent = { id: string; title: string; start: number; duration: number; preferredRow: 0 | 1; edge: string; fill: string; text?: string };

const INITIAL: CalEvent[] = [
  { id: "design", title: "Design review", start: 9 * 60 + 30, duration: 75, preferredRow: 0, edge: "#0a84ff", fill: "#0a2a4a" },
  { id: "gym", title: "Gym", start: 11 * 60, duration: 60, preferredRow: 0, edge: "#e040fb", fill: "#4a1a5a" },
  { id: "lunch", title: "Lunch", start: 12 * 60 + 30, duration: 45, preferredRow: 0, edge: "#ff9f0a", fill: "#3d2410" },
  { id: "dsa", title: "DSA study", start: 11 * 60 + 15, duration: 75, preferredRow: 1, edge: "#1ec8d8", fill: "#08302f" },
  { id: "one", title: "1:1", start: 13 * 60 + 30, duration: 45, preferredRow: 1, edge: "#ff375f", fill: "#3a1018" },
];

/**
 * Keeps each event in its usual row unless another event there overlaps it,
 * in which case it drops to the other row, like the app's day view.
 */
function assignRows(events: CalEvent[]): Record<string, 0 | 1> {
  const rows: Record<string, 0 | 1> = {};
  const placed: CalEvent[] = [];
  for (const ev of [...events].sort((a, b) => a.start - b.start)) {
    const clashes = (row: 0 | 1) =>
      placed.some((o) => rows[o.id] === row && o.start < ev.start + ev.duration && ev.start < o.start + o.duration);
    const other = ev.preferredRow === 0 ? 1 : 0;
    rows[ev.id] = clashes(ev.preferredRow) && !clashes(other) ? other : ev.preferredRow;
    placed.push(ev);
  }
  return rows;
}

function formatTime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export function CalendarView() {
  const [events, setEvents] = useState(INITIAL);
  const [selected, setSelected] = useState("gym");
  const rows = assignRows(events);
  const drag = useRef<{ id: string; originX: number; originStart: number; scale: number } | null>(null);

  function onPointerDown(event: PointerEvent<HTMLDivElement>, ev: CalEvent) {
    const rect = event.currentTarget.getBoundingClientRect();
    // Pointer movement is in screen pixels; the stage is scaled, so convert back.
    const scale = rect.width / (ev.duration * PX_PER_MIN);
    drag.current = { id: ev.id, originX: event.clientX, originStart: ev.start, scale };
    capturePointer(event.currentTarget, event.pointerId);
    setSelected(ev.id);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>, ev: CalEvent) {
    const d = drag.current;
    if (!d || d.id !== ev.id) return;
    const deltaMin = (event.clientX - d.originX) / d.scale / PX_PER_MIN;
    const snapped = Math.round((d.originStart + deltaMin) / SNAP_MIN) * SNAP_MIN;
    const start = Math.min(DAY_END_MIN - ev.duration, Math.max(DAY_START_MIN, snapped));
    setEvents((prev) => prev.map((e) => (e.id === ev.id ? { ...e, start } : e)));
  }

  return (
    <>
      <span className="absolute text-[#8e8e93]" style={{ left: 42, top: 68 }}><ChevronIcon dir="left" /></span>
      <p className="absolute text-[14px] font-bold text-white" style={{ left: 64, top: 65 }}>Wed, Nov 11</p>
      <span className="absolute text-[#8e8e93]" style={{ left: 156, top: 68 }}><ChevronIcon dir="right" /></span>
      <span className="absolute flex items-center justify-center rounded-full bg-[#2a2a2c] text-white" style={{ left: 652, top: 62, width: 24, height: 24 }} aria-hidden>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M1 4V1h3M9 6v3H6M1 1l3 3M9 9 6 6" /></svg>
      </span>

      {HOURS.map((hour, i) => (
        <div key={hour}>
          <span className="absolute w-px bg-white/[0.07]" style={{ left: GRID_LEFT + i * 112, top: 95, height: 112 }} />
          <span className="absolute text-[11px] font-bold text-[#6b6b70]" style={{ left: GRID_LEFT + i * 112 + 5, top: 93 }}>
            {hour}
          </span>
        </div>
      ))}

      {events.map((ev) => (
        <div
          key={ev.id}
          role="button"
          tabIndex={0}
          aria-label={`${ev.title}, ${formatTime(ev.start)}. Drag to move.`}
          onPointerDown={(e) => onPointerDown(e, ev)}
          onPointerMove={(e) => onPointerMove(e, ev)}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          className="absolute flex cursor-grab touch-none items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-[6px] pl-[8px] pr-1.5 text-[11px] active:cursor-grabbing"
          style={{
            left: GRID_LEFT + (ev.start - DAY_START_MIN) * PX_PER_MIN,
            top: ROW_Y[rows[ev.id]],
            width: ev.duration * PX_PER_MIN,
            height: 30,
            background: ev.fill,
            borderLeft: `3px solid ${ev.edge}`,
            outline: selected === ev.id ? "1px solid rgba(255,255,255,0.5)" : "none",
            zIndex: selected === ev.id ? 2 : 1,
            transition: "left 120ms var(--ease-out), top 200ms var(--ease-out)",
          }}
        >
          <span className="min-w-0 truncate font-bold text-white">{ev.title}</span>
          <span className="min-w-0 truncate text-[10px] font-bold text-white/50">{formatTime(ev.start)}</span>
        </div>
      ))}

      <span className="pointer-events-none absolute z-[3] w-px bg-[#ff3b30]" style={{ left: NOW_X, top: 108, height: 98 }} />
      <span className="pointer-events-none absolute z-[3] h-[7px] w-[7px] rounded-full bg-[#ff3b30]" style={{ left: NOW_X - 3, top: 105 }} />
    </>
  );
}
