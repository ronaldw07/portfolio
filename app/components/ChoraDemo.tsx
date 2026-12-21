"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { CalendarView } from "./chora-demo/CalendarView";
import { ClipboardView } from "./chora-demo/ClipboardView";
import { HomeView } from "./chora-demo/HomeView";
import { LyricsPanel } from "./chora-demo/LyricsPanel";
import { MirrorPanel } from "./chora-demo/MirrorPanel";
import { MusicView, PlayerBlock } from "./chora-demo/MusicView";
import {
  SettingsWindow,
  type NotchSettings,
} from "./chora-demo/SettingsWindow";
import { ShelfView } from "./chora-demo/ShelfView";
import { TimerView } from "./chora-demo/TimerView";
import { usePlayer } from "./chora-demo/usePlayer";
import {
  BatteryIcon,
  CalendarIcon,
  ClipboardIcon,
  GearIcon,
  HomeIcon,
  QuoteIcon,
  SpeakerIcon,
  TimerIcon,
  TrayIcon,
  WebcamIcon,
} from "./chora-demo/icons";

/** Header tabs, in the app's order. */
const HEADER_TABS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "shelf", label: "Shelf", Icon: TrayIcon },
  { id: "clipboard", label: "Clipboard", Icon: ClipboardIcon },
  { id: "timer", label: "Timer", Icon: TimerIcon },
  { id: "calendar", label: "Calendar", Icon: CalendarIcon },
] as const;

/** Right-hand header icons: default center x on the stage. */
const RIGHT_ICONS = [
  { id: "volume", label: "Volume mixer", Icon: SpeakerIcon, x: 538 },
  { id: "lyrics", label: "Lyrics", Icon: QuoteIcon, x: 570 },
  { id: "mirror", label: "Mirror", Icon: WebcamIcon, x: 598 },
  { id: "settings", label: "Settings", Icon: GearIcon, x: 627 },
  { id: "battery", label: "Battery", Icon: BatteryIcon, x: 663 },
] as const;

/** What the pills below the notch select. Volume, Music and Lyrics are all the Home tab. */
const VIEWS = [
  { id: "volume", label: "Volume" },
  { id: "music", label: "Music" },
  { id: "lyrics", label: "Lyrics" },
  { id: "shelf", label: "Shelf" },
  { id: "clipboard", label: "Clipboard" },
  { id: "timer", label: "Timer" },
  { id: "calendar", label: "Calendar" },
] as const;

/** The mirror is header-only, so autoplay never asks for the camera. */
type ViewId = (typeof VIEWS)[number]["id"] | "mirror";

/** The notch opens from its closed size (185 x 32 of the 720 x 228 stage) when it scrolls into view. */
const MENUS = ["File", "Edit", "View", "Go", "Window", "Help"];
const NOTCH_CLOSED_CLIP = "inset(0 37% 86% 37% round 0 0 10px 10px)";
const NOTCH_OPEN_CLIP = "inset(0 0 0 0 round 0 0 0 0)";
const OPEN_MS = 500;
const CONTENT_FADE_MS = 250;
const CONTENT_FADE_DELAY_MS = 180;
const SCREEN_BACKGROUND = [
  "radial-gradient(ellipse 60% 70% at 15% 120%, rgba(98,70,190,0.8), transparent 70%)",
  "radial-gradient(ellipse 60% 70% at 88% 110%, rgba(20,130,190,0.75), transparent 70%)",
  "linear-gradient(#11141d, #0a0c12)",
].join(", ");

const DEFAULT_SETTINGS: NotchSettings = {
  showLyricsButton: true,
  showMirrorButton: true,
  showBattery: true,
};
/** Space a header icon gives up when its neighbor to the right is hidden. */
const ICON_REFLOW = 30;
/** Player and panel positions when the panel shares the Home tab with the compact player. */

/** Stage is drawn at a fixed size and scaled to fit, so every coordinate stays literal. */
const STAGE_WIDTH = 720;
const STAGE_HEIGHT = 228;
/** Where the notch panel starts inside the stage. */
const NOTCH_PANEL_LEFT = 24;
/** Menu bar padding plus a little air before the notch. */
const MENU_CLEARANCE_PX = 24;
/**
 * Menus may only run up to the notch's left edge. The stage is centered and at
 * most STAGE_WIDTH wide, so that edge is the side margin plus the scaled panel offset.
 */
/** Room for "Finder" alone, which stays even when no menu fits. */
const FINDER_MIN_WIDTH = "3rem";
const MENUS_MAX_WIDTH = `max(${FINDER_MIN_WIDTH}, calc((100cqw - min(100cqw, ${STAGE_WIDTH}px)) / 2 + min(100cqw, ${STAGE_WIDTH}px) * ${NOTCH_PANEL_LEFT / STAGE_WIDTH} - ${MENU_CLEARANCE_PX}px))`;
/** The app's header sits level with the physical notch, higher than the old screenshots show. */
const HEADER_LIFT = 8;
const ICON_SLOT = 38;
const ICON_ORIGIN = 44;
const ADVANCE_MS = 3600;
/** Mirrors the app: content scales up from 0.8 at the top while fading, ~0.35s. */
const SWITCH_MS = 350;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function viewStyle(isActive: boolean): CSSProperties {
  return {
    opacity: isActive ? 1 : 0,
    transform: isActive ? "scale(1)" : "scale(0.8)",
    transformOrigin: "50% 0",
    transition: `opacity ${SWITCH_MS}ms var(--ease-out), transform ${SWITCH_MS}ms var(--ease-out)`,
    pointerEvents: isActive ? "auto" : "none",
  };
}

function Panel({
  isActive,
  children,
}: {
  isActive: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="absolute inset-0"
      style={viewStyle(isActive)}
      aria-hidden={!isActive}
      inert={!isActive}
    >
      {children}
    </div>
  );
}

/**
 * A working copy of Chora's notch. The sliders, timer, player and calendar all
 * respond, and it cycles through the tabs on its own until someone touches it.
 */
export function ChoraDemo() {
  const player = usePlayer();
  const [view, setView] = useState<ViewId>("volume");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scale, setScale] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [touched, setTouched] = useState(false);
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = frame.current;
    if (!node) return;
    const measure = () => setScale(node.clientWidth / STAGE_WIDTH);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = screen.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOpen(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !open ||
      touched ||
      hovered ||
      window.matchMedia(REDUCED_MOTION).matches
    )
      return;
    const timer = window.setTimeout(() => {
      setView(
        (current) =>
          VIEWS[(VIEWS.findIndex((v) => v.id === current) + 1) % VIEWS.length]
            .id,
      );
    }, ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [open, view, touched, hovered]);

  const headerTab =
    view === "shelf" ||
    view === "clipboard" ||
    view === "timer" ||
    view === "calendar"
      ? view
      : "home";
  const activeIndex = HEADER_TABS.findIndex((t) => t.id === headerTab);
  const choose = (id: ViewId) => {
    setTouched(true);
    setView(id);
  };
  const toggleView = (id: ViewId) => choose(view === id ? "music" : id);

  function changeSettings(next: NotchSettings) {
    setSettings(next);
    if (view === "lyrics" && !next.showLyricsButton) setView("music");
    if (view === "mirror" && !next.showMirrorButton) setView("music");
  }

  const hidden: Record<string, boolean> = {
    lyrics: !settings.showLyricsButton,
    mirror: !settings.showMirrorButton,
    battery: !settings.showBattery,
  };
  const rightIcons = RIGHT_ICONS.filter(({ id }) => !hidden[id]).map(
    (icon) => ({
      ...icon,
      x:
        icon.x +
        ICON_REFLOW *
          RIGHT_ICONS.filter((other) => other.x > icon.x && hidden[other.id])
            .length,
    }),
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={() => setTouched(true)}
    >
      <div
        ref={screen}
        className="@container relative overflow-hidden rounded-[22px] border border-[#2a2e3a] pb-10 sm:pb-14"
        style={{ background: SCREEN_BACKGROUND }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 flex h-[22px] justify-between bg-white/[0.06] px-3 text-[10px] leading-[22px] text-[#e9edf3]/75 sm:h-[26px] sm:px-4 sm:text-xs sm:leading-[26px]"
          style={{ fontFamily: "-apple-system, system-ui, sans-serif" }}
        >
          {/* Menus that don't fit before the notch wrap onto a hidden second row, as on a real Mac. */}
          <span className="flex h-full min-w-0 flex-wrap gap-x-3 overflow-hidden" style={{ maxWidth: MENUS_MAX_WIDTH }}>
            <b className="font-semibold text-[#e9edf3]">Finder</b>
            {MENUS.map((menu) => (
              <span key={menu} className="hidden sm:inline">
                {menu}
              </span>
            ))}
          </span>
          <span>4:12 PM</span>
        </div>
        <div
          ref={frame}
          className="relative mx-auto w-full max-w-[720px]"
          style={{
            aspectRatio: `${STAGE_WIDTH} / ${STAGE_HEIGHT}`,
            opacity: scale ? 1 : 0,
            clipPath: open ? NOTCH_OPEN_CLIP : NOTCH_CLOSED_CLIP,
            transition: `clip-path ${OPEN_MS}ms var(--ease-out)`,
          }}
        >
          <div
            className="absolute left-0 top-0 select-none font-[-apple-system,system-ui,sans-serif]"
            style={{
              width: STAGE_WIDTH,
              height: STAGE_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: "0 0",
            }}
          >
            <div
              className="absolute bg-black"
              style={{
                left: NOTCH_PANEL_LEFT,
                top: 0,
                width: 672,
                height: 212,
                borderRadius: "0 0 24px 24px",
                boxShadow: "0 18px 36px -12px rgba(0,0,0,0.32)",
              }}
            />

            {[12, 696].map((left, i) => (
              <span
                key={left}
                aria-hidden
                className="absolute"
                style={{
                  left,
                  top: 0,
                  width: 12,
                  height: 12,
                  background: `radial-gradient(circle at ${i === 0 ? "0 100%" : "100% 100%"}, transparent 11.5px, #000 12px)`,
                }}
              />
            ))}
            <div
              className="absolute inset-0"
              style={{
                opacity: open ? 1 : 0,
                transform: `translateY(-${HEADER_LIFT}px)`,
                transition: `opacity ${CONTENT_FADE_MS}ms var(--ease-out) ${open ? CONTENT_FADE_DELAY_MS : 0}ms`,
              }}
            >
              <div
                className="absolute rounded-full bg-[#2a2a2c]"
                style={{
                  left: ICON_ORIGIN,
                  top: 12,
                  width: ICON_SLOT,
                  height: 24,
                  transform: `translateX(${activeIndex * ICON_SLOT}px)`,
                  transition: `transform ${SWITCH_MS}ms var(--ease-out)`,
                }}
              />
              <div
                role="tablist"
                aria-label="Chora tabs"
                className="absolute z-10 flex"
                style={{ left: ICON_ORIGIN, top: 12 }}
              >
                {HEADER_TABS.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-label={label}
                    aria-selected={headerTab === id}
                    onClick={() =>
                      choose(id === "home" ? "music" : (id as ViewId))
                    }
                    className={`flex items-center justify-center rounded-full transition-colors duration-200 ${
                      headerTab === id ? "text-white" : "text-[#8e8e93]"
                    } pressable hover:text-white`}
                    style={{ width: ICON_SLOT, height: 24 }}
                  >
                    <Icon />
                  </button>
                ))}
              </div>
              {rightIcons.map(({ id, label, Icon, x }) => {
                const action =
                  id === "volume" || id === "lyrics" || id === "mirror"
                    ? () => toggleView(id)
                    : id === "settings"
                      ? () => {
                          setTouched(true);
                          setSettingsOpen((open) => !open);
                        }
                      : null;
                const pressed =
                  id === view || (id === "settings" && settingsOpen);
                const cls =
                  "absolute z-10 flex items-center justify-center rounded-full text-white transition-colors duration-200";
                const box = {
                  left: x - 15,
                  top: 9,
                  width: id === "battery" ? 34 : 30,
                  height: 30,
                };
                return action ? (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    aria-pressed={pressed}
                    onClick={action}
                    className={`pressable ${cls} ${pressed ? "bg-white/15" : "hover:bg-white/10"}`}
                    style={box}
                  >
                    <Icon />
                  </button>
                ) : (
                  <span
                    key={id}
                    aria-hidden
                    className={`pointer-events-none ${cls}`}
                    style={box}
                  >
                    <Icon />
                  </span>
                );
              })}

              <Panel isActive={view === "volume"}>
                <HomeView player={player} />
              </Panel>
              <Panel isActive={view === "music"}>
                <MusicView player={player} />
              </Panel>
              <Panel isActive={view === "lyrics"}>
                <PlayerBlock player={player} />
                <LyricsPanel player={player} />
              </Panel>
              <Panel isActive={view === "mirror"}>
                <PlayerBlock player={player} />
                <MirrorPanel active={view === "mirror"} />
              </Panel>
              <Panel isActive={view === "shelf"}>
                <ShelfView />
              </Panel>
              <Panel isActive={view === "clipboard"}>
                <ClipboardView />
              </Panel>
              <Panel isActive={view === "timer"}>
                <TimerView active={view === "timer"} />
              </Panel>
              <Panel isActive={view === "calendar"}>
                <CalendarView />
              </Panel>

              {settingsOpen && (
                <SettingsWindow
                  settings={settings}
                  onChange={changeSettings}
                  onClose={() => setSettingsOpen(false)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className="mt-6 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Choose a Chora tab"
      >
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => choose(v.id)}
            className={`pressable rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 sm:px-4 ${
              view === v.id
                ? "border-foreground bg-foreground text-background"
                : "border-line text-muted hover:border-foreground"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
        Everything here works. Drag, click, play.
      </p>
    </div>
  );
}
