"use client";

import { useState, type ReactNode } from "react";

type ShelfFile = { id: string; name: string; badge?: number; icon: ReactNode };

const ICON = 44;

function Doc({ color, children }: { color: string; children: ReactNode }) {
  return (
    <svg width={ICON} height={ICON} viewBox="0 0 44 44" aria-hidden>
      <rect x="9" y="3" width="26" height="38" rx="5" fill={color} />
      {children}
    </svg>
  );
}

const FILES: readonly ShelfFile[] = [
  {
    id: "resume",
    name: "Resume.pdf",
    icon: (
      <Doc color="#ff453a">
        <path d="M15 12h8M15 17h8M27 12h4M27 17h4" stroke="#1c0a09" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="23" width="16" height="12" rx="2" fill="#1c0a09" />
      </Doc>
    ),
  },
  {
    id: "notch",
    name: "Notch.png",
    icon: (
      <svg width={ICON} height={ICON} viewBox="0 0 44 44" aria-hidden>
        <rect x="3" y="7" width="38" height="30" rx="5" fill="#0a84ff" />
        <circle cx="13" cy="16" r="3.500" fill="#031a33" />
        <path d="M3 33l12-11 9 8 6-5 11 9v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4Z" fill="#031a33" />
      </svg>
    ),
  },
  {
    id: "demo",
    name: "Demo.mov",
    badge: 3,
    icon: (
      <svg width={ICON} height={ICON} viewBox="0 0 44 44" aria-hidden>
        <rect x="2" y="9" width="40" height="26" rx="4" fill="#d84cf5" />
        <path d="M14 22h16" stroke="#2a0a33" strokeWidth="3" strokeLinecap="round" />
        {[13, 19, 25, 31].map((y) => (
          <g key={y} fill="#2a0a33">
            <rect x="5" y={y - 2} width="3" height="3" rx="1" />
            <rect x="36" y={y - 2} width="3" height="3" rx="1" />
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: "assets",
    name: "Assets.zip",
    icon: (
      <svg width={ICON} height={ICON} viewBox="0 0 44 44" aria-hidden>
        <rect x="4" y="5" width="36" height="9" rx="3" fill="#ff9f2f" />
        <path d="M7 16h30v20a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V16Z" fill="#ff9f2f" />
        <rect x="17" y="21" width="10" height="4" rx="2" fill="#4a2a05" />
      </svg>
    ),
  },
  {
    id: "notes",
    name: "Notes.txt",
    icon: (
      <Doc color="#98989d">
        <path d="M22 3h8l5 5v6h-8a5 5 0 0 1-5-5V3Z" fill="#c7c7cc" />
        <path d="M15 24h14M15 30h14" stroke="#2a2a2c" strokeWidth="3" strokeLinecap="round" />
      </Doc>
    ),
  },
];

/** The shelf tab: files sitting in the dashed drop zone. Click to select, hover for the remove button. */
export function ShelfView() {
  const [ids, setIds] = useState(() => FILES.map((file) => file.id));
  const [selected, setSelected] = useState<string | null>("notch");
  const shelved = FILES.filter((file) => ids.includes(file.id));

  const remove = (id: string) => setIds((current) => current.filter((value) => value !== id));

  return (
    <div
      className="absolute flex items-center justify-center rounded-[18px] border-[1.5px] border-dashed border-white/25"
      style={{ left: 45, top: 52, width: 630, height: 156 }}
    >
      {shelved.length === 0 ? (
        <div className="flex flex-col items-center gap-2 text-[11px] font-medium text-[#8e8e93]">
          <span>Drop files here</span>
          <button
            type="button"
            onClick={() => {
              setIds(FILES.map((file) => file.id));
              setSelected(null);
            }}
            className="pressable rounded-full bg-white/10 px-3 py-1 text-white"
          >
            Put the files back
          </button>
        </div>
      ) : (
        <div className="flex gap-[23px]">
          {shelved.map((file) => (
            <div
              key={file.id}
              role="button"
              tabIndex={0}
              aria-pressed={selected === file.id}
              aria-label={file.name}
              onClick={() => setSelected(selected === file.id ? null : file.id)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setSelected(selected === file.id ? null : file.id);
              }}
              className={`group relative flex w-[78px] cursor-default flex-col items-center gap-2 rounded-xl border-[1.5px] px-1 pb-2 pt-3 text-[12px] font-semibold text-white outline-none transition-colors duration-150 ${
                selected === file.id ? "border-[#0a84ff] bg-[#0a84ff]/20" : "border-transparent hover:bg-white/[0.06]"
              }`}
            >
              {file.icon}
              <span className="whitespace-nowrap">{file.name}</span>
              {file.badge && (
                <span className="absolute right-[-2px] top-[2px] flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#0a84ff] text-[12px] font-bold">
                  {file.badge}
                </span>
              )}
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={(event) => {
                  event.stopPropagation();
                  remove(file.id);
                }}
                className="absolute left-[3px] top-[3px] flex h-4 w-4 items-center justify-center rounded-full bg-[#3a3a3c] opacity-0 transition-opacity duration-150 focus-visible:opacity-100 group-hover:opacity-100"
              >
                <svg width="7" height="7" viewBox="0 0 8 8" aria-hidden>
                  <path d="M1 1l6 6M7 1L1 7" stroke="#fff" strokeWidth="1.500" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
