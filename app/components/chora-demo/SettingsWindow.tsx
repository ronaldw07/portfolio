"use client";

import { useEffect } from "react";

export type NotchSettings = {
  showLyricsButton: boolean;
  showMirrorButton: boolean;
  showBattery: boolean;
};

type SettingsWindowProps = {
  settings: NotchSettings;
  onChange: (next: NotchSettings) => void;
  onClose: () => void;
};

const OPTIONS: { key: keyof NotchSettings; label: string; hint: string }[] = [
  { key: "showLyricsButton", label: "Show lyrics button", hint: "Synced lyrics beside the player" },
  { key: "showMirrorButton", label: "Show mirror button", hint: "A quick look at your camera" },
  { key: "showBattery", label: "Show battery indicator", hint: "Charge level in the header" },
];

function Toggle({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className="relative h-[18px] w-[30px] shrink-0 rounded-full transition-colors duration-200"
      style={{ background: on ? "#30d158" : "#48484a" }}
    >
      <span
        className="absolute left-0 top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-transform duration-200 ease-[var(--ease-out)]"
        style={{ transform: `translateX(${on ? 14 : 2}px)` }}
      />
    </button>
  );
}

/** A small stand-in for Chora's Settings window. The toggles really change the notch's header. */
export function SettingsWindow({ settings, onChange, onClose }: SettingsWindowProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-label="Chora Settings"
      className="absolute z-20 overflow-hidden rounded-xl border border-white/10 bg-[#1e1e20] text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)]"
      style={{ left: 190, top: 52, width: 340, animation: "settings-in 220ms var(--ease-out)" }}
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
        <button type="button" aria-label="Close settings" onClick={onClose} className="h-[10px] w-[10px] rounded-full bg-[#ff5f57]" />
        <span className="h-[10px] w-[10px] rounded-full bg-[#febc2e]/40" />
        <span className="h-[10px] w-[10px] rounded-full bg-[#28c840]/40" />
        <span className="flex-1 pr-12 text-center text-[11px] font-semibold text-[#c7c7cc]">Settings</span>
      </div>
      <ul className="divide-y divide-white/[0.06] px-4 py-1">
        {OPTIONS.map(({ key, label, hint }) => (
          <li key={key} className="flex items-center justify-between gap-4 py-2.5">
            <span>
              <span className="block text-[12px] font-semibold">{label}</span>
              <span className="block text-[10.5px] text-[#8e8e93]">{hint}</span>
            </span>
            <Toggle on={settings[key]} label={label} onClick={() => onChange({ ...settings, [key]: !settings[key] })} />
          </li>
        ))}
      </ul>
    </div>
  );
}
