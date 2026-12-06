"use client";

import { SLOT as SLOT_BOX } from "./MusicView";
import type { Player } from "./usePlayer";

/** Placeholder lines for the demo, spread across the track. */
const LINES: readonly { time: number; text: string }[] = [
  { time: 6, text: "Streetlights hum a low refrain" },
  { time: 22, text: "Window glass and passing rain" },
  { time: 38, text: "Every sign is turning blue" },
  { time: 54, text: "Somewhere the night is waiting too" },
  { time: 70, text: "Hold the line, don't look back" },
  { time: 86, text: "City lights along the track" },
  { time: 102, text: "We keep driving toward the glow" },
  { time: 118, text: "Nowhere else we'd rather go" },
  { time: 134, text: "Static fades, the chorus climbs" },
  { time: 150, text: "Neon blur and borrowed time" },
  { time: 166, text: "Let the whole skyline ring" },
  { time: 182, text: "Say it loud and let it sing" },
  { time: 198, text: "Slow the engine, hold the sound" },
  { time: 214, text: "Quiet now, the lights go down" },
];

const SLOT = { width: SLOT_BOX.width, height: SLOT_BOX.height } as const;
const LINE_STEP = 34;
const OPACITY_BY_DISTANCE = [1, 0.45, 0.25] as const;
const FAR_OPACITY = 0.12;

function currentIndex(seconds: number) {
  let index = -1;
  LINES.forEach((line, i) => {
    if (line.time <= seconds) index = i;
  });
  return index;
}

/** Synced lyrics that glide as the track plays. Click a line to jump to it. */
export function LyricsPanel({ player }: { player: Player }) {
  const current = currentIndex(player.seconds);
  const focus = Math.max(current, 0);
  const offset = SLOT.height / 2 - LINE_STEP / 2 - focus * LINE_STEP;

  return (
    <div className="absolute overflow-hidden" style={{ left: SLOT_BOX.left, top: SLOT_BOX.top, ...SLOT, maskImage: "linear-gradient(transparent, #000 22%, #000 78%, transparent)" }} role="list" aria-label="Lyrics">
      <div style={{ transform: `translateY(${offset}px)`, transition: "transform 450ms var(--ease-out)" }}>
        {LINES.map((line, i) => {
          const distance = Math.abs(i - focus);
          const opacity = current < 0 ? 0.3 : (OPACITY_BY_DISTANCE[distance] ?? FAR_OPACITY);
          return (
            <button
              key={line.time}
              type="button"
              role="listitem"
              onClick={() => player.seek(line.time)}
              className="flex w-full items-center justify-center text-center text-white"
              style={{
                height: LINE_STEP,
                opacity,
                fontSize: i === current ? 14 : 12,
                fontWeight: i === current ? 600 : 400,
                transition: "opacity 300ms var(--ease-out), font-size 300ms var(--ease-out)",
              }}
            >
              {line.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
