"use client";

import { useEffect, useState } from "react";

export const TRACK_SECONDS = 243;
const START_SECONDS = 102;
const TICK_MS = 250;

export type Player = {
  seconds: number;
  playing: boolean;
  shuffle: boolean;
  repeat: boolean;
  seek: (seconds: number) => void;
  togglePlaying: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
};

/** Playback state shared by the music view and the lyrics panel, so they stay in step. */
export function usePlayer(): Player {
  const [seconds, setSeconds] = useState(START_SECONDS);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSeconds((s) => {
        const next = s + TICK_MS / 1000;
        if (next < TRACK_SECONDS) return next;
        return repeat ? 0 : TRACK_SECONDS;
      });
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [playing, repeat]);

  return {
    seconds,
    playing,
    shuffle,
    repeat,
    seek: (value) => setSeconds(Math.min(TRACK_SECONDS, Math.max(0, value))),
    togglePlaying: () => setPlaying((p) => !p),
    toggleShuffle: () => setShuffle((v) => !v),
    toggleRepeat: () => setRepeat((v) => !v),
  };
}
