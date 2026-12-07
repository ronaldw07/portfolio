"use client";

import { useState } from "react";
import { PlayerBlock, SLOT } from "./MusicView";
import { Slider } from "./Slider";
import type { Player } from "./usePlayer";

const APPS = [
  { name: "Spotify", color: "#30d158", initial: 80, glyph: "M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 9 18Zm10-2a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 19 16Z" },
  { name: "Discord", color: "#5e5ce6", initial: 35, glyph: "M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-4 3.500V16h-.5A2.500 2.500 0 0 1 4 13.500v-7Z" },
  { name: "Dia", color: "#2f95ff", initial: 100, glyph: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.500 2.300 3.700 5.300 3.700 9S14.500 18.700 12 21M12 3C9.500 5.300 8.300 8.300 8.300 12s1.200 6.700 3.700 9M3.500 9h17M3.500 15h17" },
] as const;

/** Sizes are the app's own points; the slot is scaled to the stage. */
const SLOT_SCALE = SLOT.width / 215;

export function HomeView({ player }: { player: Player }) {
  const [master, setMaster] = useState(62);
  const [levels, setLevels] = useState<number[]>(APPS.map((app) => app.initial));

  return (
    <>
      <PlayerBlock player={player} />

      <div
        className="absolute"
        style={{ left: SLOT.left, top: SLOT.top, width: 215, height: 130, transform: `scale(${SLOT_SCALE})`, transformOrigin: "0 0" }}
      >
        <svg className="absolute text-white" style={{ left: 3, top: 4, width: 16, height: 16 }} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path d="M1.500 6v4h2.500L8 13.500v-11L4 6H1.500Z" /><path d="M10 5.500a3.200 3.200 0 0 1 0 5M12 3.800a5.600 5.600 0 0 1 0 8.400" fill="none" stroke="currentColor" strokeWidth="1.200" strokeLinecap="round" />
        </svg>
        <Slider
          label="Master volume"
          value={master}
          onChange={setMaster}
          knobWidth={30}
          knobHeight={20}
          trackHeight={5}
          style={{ left: 30, top: 1, width: 151 }}
        />
        <span className="absolute w-[26px] text-right text-[11px] font-semibold tabular-nums text-white" style={{ left: 189, top: 3 }}>
          {Math.round(master)}
        </span>

        {APPS.map((app, i) => {
          const top = 28 + i * 24;
          return (
            <div key={app.name}>
              <div className="absolute flex items-center justify-center rounded-[4px]" style={{ left: 0, top: top + 2, width: 16, height: 16, background: app.color }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill={app.name === "Dia" ? "none" : "#fff"} stroke={app.name === "Dia" ? "#fff" : "none"} strokeWidth="1.800" aria-hidden>
                  <path d={app.glyph} />
                </svg>
              </div>
              <span className="absolute text-[10px] font-medium text-white" style={{ left: 22, top: top + 3 }}>
                {app.name}
              </span>
              <Slider
                label={`${app.name} volume`}
                value={levels[i]}
                onChange={(next) => setLevels((prev) => prev.map((v, j) => (j === i ? next : v)))}
                knobWidth={18}
                knobHeight={11}
                trackHeight={3}
                style={{ left: 86, top: top + 4.5, width: 101 }}
              />
              <span className="absolute w-[22px] text-right text-[9px] font-medium tabular-nums text-[#8e8e93]" style={{ left: 193, top: top + 4 }}>
                {Math.round(levels[i])}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}
