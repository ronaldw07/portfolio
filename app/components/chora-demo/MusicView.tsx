"use client";

import { Slider } from "./Slider";
import { TRACK_SECONDS, type Player } from "./usePlayer";

const BAR_COUNT = 4;


const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

function Glyph({ d, size = 22, dim = false }: { d: string; size?: number; dim?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={dim ? "opacity-50" : ""}>
      <path d={d} />
    </svg>
  );
}

const PAUSE = "M6 4h4v16H6V4Zm8 0h4v16h-4V4Z";
const PLAY = "M7 4.5v15l13-7.5-13-7.5Z";
const PREV = "M11 5v14L2 12l9-7Zm10 0v14l-9-7 9-7Z";
const NEXT = "M13 5v14l9-7-9-7ZM3 5v14l9-7L3 5Z";
const SHUFFLE = "M16 3h5v5l-2-2-4.3 4.3-1.4-1.4L17.6 4.6 16 3ZM3 5h3.5c1.5 0 2.7.7 3.6 1.9l5.7 7.7c.4.5.9.9 1.7.9H19l-2-2 1.4-1.4L22 16l-3.6 3.6L17 18.2l2-2h-1.5c-1.4 0-2.6-.7-3.5-1.9L8.4 6.6C8 6.1 7.4 6 6.5 6H3V5Zm0 13h3.5c.9 0 1.6-.2 2.2-.9l.8-1.1 1.2 1.6C10.7 18.6 9.4 19 8 19H3v-1Z";
const REPEAT = "M7 7h10v3l4-4-4-4v3H5v6h2V7Zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4Z";

/** Where the slot beside the player sits (volume, lyrics and mirror share it), in stage px. */
export const SLOT = { left: 419, top: 48, width: 226, height: 137 } as const;

const ART_GRADIENT = "linear-gradient(135deg,#dc3cf0,#ff3b6b 55%,#ff8a3d)";
const TINT = "#f08a4b";
const COLUMN_LEFT = 209;
const COMPACT_WIDTH = 191;
const WIDE_WIDTH = 470;
const COMPACT_SPACING = 41;
const WIDE_SPACING = 56;

/**
 * The player as the app draws it on the home tab: album art with a Spotify
 * badge, title, tinted artist, progress bar and five controls. Compact leaves
 * room for the panel slot; wide takes the whole notch.
 */
export function PlayerBlock({ player, wide = false }: { player: Player; wide?: boolean }) {
  const { seconds, playing, shuffle, repeat } = player;
  const width = wide ? WIDE_WIDTH : COMPACT_WIDTH;
  const spacing = wide ? WIDE_SPACING : COMPACT_SPACING;
  const center = COLUMN_LEFT + width / 2;
  const restart = () => player.seek(0);

  return (
    <>
      <div className="absolute rounded-2xl" style={{ left: 41, top: 53, width: 149, height: 149, background: ART_GRADIENT }} />
      <span
        className="absolute flex items-center justify-center rounded-full bg-[#1ed760] text-black"
        style={{ left: 172, top: 184, width: 26, height: 26 }}
        aria-hidden
      >
        <Glyph d="M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 9 18Zm10-2a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 19 16Z" size={15} />
      </span>

      <p className="absolute whitespace-nowrap text-[13.5px] font-bold text-white" style={{ left: COLUMN_LEFT, top: 60 }}>Midnight City</p>
      <p className="absolute whitespace-nowrap text-[13.5px] font-medium" style={{ left: COLUMN_LEFT, top: 77, color: TINT }}>M83</p>

      {wide && (
        <div className="absolute flex items-end gap-[3px]" style={{ left: COLUMN_LEFT + width - 25, top: 62, height: 22, width: 25 }} aria-hidden>
          {Array.from({ length: BAR_COUNT }, (_, i) => (
            <span
              key={i}
              className={`w-[4px] rounded-full bg-[#ff375f] ${playing ? "viz-bar" : ""}`}
              style={{ height: playing ? undefined : [10, 17, 13, 22][i], animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>
      )}

      <Slider
        label="Playback position"
        value={(seconds / TRACK_SECONDS) * 100}
        onChange={(v) => player.seek((v / 100) * TRACK_SECONDS)}
        track="#3a3a3c"
        fill="#ffffff"
        trackHeight={5}
        knobWidth={0}
        knobHeight={14}
        style={{ left: COLUMN_LEFT, top: 103, width }}
      />
      <span className="absolute text-[11px] tabular-nums" style={{ left: COLUMN_LEFT, top: 121, color: TINT }}>
        {formatTime(seconds)}
      </span>
      <span className="absolute text-right text-[11px] tabular-nums" style={{ left: COLUMN_LEFT + width - 50, top: 121, width: 50, color: TINT }}>
        {formatTime(TRACK_SECONDS)}
      </span>

      {[
        { x: -2, label: "Shuffle", node: <Glyph d={SHUFFLE} size={16} />, pressed: shuffle, onClick: player.toggleShuffle, dim: true },
        { x: -1, label: "Previous track", node: <Glyph d={PREV} size={22} />, onClick: restart },
        { x: 0, label: playing ? "Pause" : "Play", node: <Glyph d={playing ? PAUSE : PLAY} size={25} />, onClick: player.togglePlaying },
        { x: 1, label: "Next track", node: <Glyph d={NEXT} size={22} />, onClick: restart },
        { x: 2, label: "Repeat", node: <Glyph d={REPEAT} size={16} />, pressed: repeat, onClick: player.toggleRepeat, dim: true },
      ].map(({ x, label, node, pressed, onClick, dim }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          aria-pressed={pressed}
          onClick={onClick}
          className={`pressable absolute flex -translate-x-1/2 items-center justify-center ${dim && !pressed ? "text-[#6b6b70]" : "text-white"}`}
          style={{ left: center + x * spacing, top: 161, width: 34, height: 32 }}
        >
          {node}
        </button>
      ))}
    </>
  );
}

export function MusicView({ player }: { player: Player }) {
  return <PlayerBlock player={player} wide />;
}
