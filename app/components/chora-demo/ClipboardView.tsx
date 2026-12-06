"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ClipKind = "text" | "link" | "image" | "file";
type ClipItem = { id: number; kind: ClipKind; title: string; sub: string };

const START_ITEMS: readonly ClipItem[] = [
  { id: 1, kind: "text", title: "Meet at 6 by the north entrance", sub: "Text · 2 min ago" },
  { id: 2, kind: "link", title: "getchora.vercel.app", sub: "Link · 9 min ago" },
  { id: 3, kind: "image", title: "Screenshot 2026-11-11 at 3.58 PM", sub: "Image · 14 min ago" },
  { id: 4, kind: "file", title: "Notes.pdf", sub: "File · 1 hr ago" },
  { id: 5, kind: "text", title: "git push fork HEAD:main", sub: "Text · 2 hr ago" },
];

const COPIED_MS = 1000;
const CONFIRM_MS = 2000;

const THUMB_ICON: Record<Exclude<ClipKind, "image">, ReactNode> = {
  text: <path d="M4 3h8v2H4V3Zm0 4h8v2H4V7Zm0 4h5v2H4v-2Z" />,
  link: <path d="M6.500 4H5a3 3 0 0 0 0 6h1.500v-1.500H5a1.500 1.500 0 0 1 0-3h1.500V4Zm3 0v1.500H11a1.500 1.500 0 0 1 0 3H9.500V10H11a3 3 0 0 0 0-6H9.500ZM5.500 7.200h5v1.600h-5V7.200Z" />,
  file: <path d="M4 2h5l3 3v9H4V2Zm5 0v3h3" />,
};

/** The clipboard tab: recent copies, newest first. Click one to copy it again, hover for the bin. */
export function ClipboardView() {
  const [items, setItems] = useState<readonly ClipItem[]>(START_ITEMS);
  const [previous, setPrevious] = useState<readonly ClipItem[] | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const copiedTimer = useRef<number>(0);
  const confirmTimer = useRef<number>(0);

  useEffect(
    () => () => {
      window.clearTimeout(copiedTimer.current);
      window.clearTimeout(confirmTimer.current);
    },
    [],
  );

  const remove = (next: readonly ClipItem[]) => {
    setPrevious(items);
    setItems(next);
  };

  const copy = (id: number) => {
    setCopiedId(id);
    window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopiedId(null), COPIED_MS);
  };

  const deleteAll = () => {
    if (items.length === 0) return;
    if (!confirming) {
      setConfirming(true);
      confirmTimer.current = window.setTimeout(() => setConfirming(false), CONFIRM_MS);
      return;
    }
    window.clearTimeout(confirmTimer.current);
    setConfirming(false);
    remove([]);
  };

  return (
    <div className="absolute" style={{ left: 45, top: 50, width: 630, height: 160 }}>
      <div className="flex h-4 justify-end gap-3 pr-1.5 text-[10px] font-semibold">
        <button
          type="button"
          onClick={() => {
            if (!previous) return;
            setItems(previous);
            setPrevious(null);
          }}
          className={`text-white transition-opacity duration-200 ${previous ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          Undo
        </button>
        <button type="button" onClick={deleteAll} className="text-[#ff453a]">
          {confirming ? "Confirm" : "Delete All"}
        </button>
      </div>

      <div
        className="mt-[2px] flex flex-col gap-1 overflow-hidden"
        style={{ height: 140, maskImage: "linear-gradient(#000 82%, transparent)" }}
      >
        {items.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-[11px] text-[#8e8e93]">
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M4 2.500h1.200a.8.8 0 0 0 .8.6h4a.8.8 0 0 0 .8-.6H12a1.500 1.500 0 0 1 1.500 1.500v8.500A1.500 1.500 0 0 1 12 14H4a1.500 1.500 0 0 1-1.500-1.500V4A1.500 1.500 0 0 1 4 2.500Z" />
            </svg>
            Nothing copied yet
          </div>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-label={`Copy ${item.title}`}
            onClick={() => copy(item.id)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              copy(item.id);
            }}
            className="group flex h-[34px] flex-none cursor-pointer items-center gap-2.5 rounded-lg px-2 text-white outline-none transition-colors duration-150 hover:bg-white/10 focus-visible:bg-white/10"
          >
            <span
              className="flex h-[26px] w-[34px] flex-none items-center justify-center overflow-hidden rounded-md bg-[#1c1c1e] text-[#8e8e93]"
              style={item.kind === "image" ? { background: "linear-gradient(135deg,#3d6bd8,#b04fd6)" } : undefined}
            >
              {item.kind !== "image" && (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  {THUMB_ICON[item.kind]}
                </svg>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-semibold leading-tight">{item.title}</span>
              <span className="block truncate text-[10px] leading-tight text-[#8e8e93]">{item.sub}</span>
            </span>
            {copiedId === item.id ? (
              <span className="flex items-center gap-[3px] rounded-[5px] bg-[#30d158]/15 px-1.5 py-[3px] text-[9px] font-semibold text-[#30d158]">
                Copied
                <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden>
                  <path d="M1 4.200L3 6l4-4.500" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            ) : (
              <button
                type="button"
                aria-label={`Delete ${item.title}`}
                onClick={(event) => {
                  event.stopPropagation();
                  remove(items.filter((other) => other.id !== item.id));
                }}
                className="hidden h-5 w-5 items-center justify-center rounded-[5px] bg-[#ff453a]/15 text-[#ff453a] focus-visible:flex group-hover:flex"
              >
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  <path d="M6 2h4l.5 1.500H14V5H2V3.500h3.500L6 2Zm-2.500 4h9l-.7 8H4.200l-.7-8Z" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
