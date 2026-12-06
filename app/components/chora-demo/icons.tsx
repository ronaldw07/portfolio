import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 17,
  height: 17,
  viewBox: "0 0 16 16",
  fill: "currentColor",
  "aria-hidden": true,
};

export const HomeIcon = () => (
  <svg {...base}><path d="M8 1.5 1 7.6h2V14h3.6v-4h2.8v4H13V7.6h2L8 1.5Z" /></svg>
);
export const MusicIcon = () => (
  <svg {...base}><path d="M6 2.5v8.2a2.3 2.3 0 1 0 1.5 2.1V5.3l4-1v4.4a2.3 2.3 0 1 0 1.5 2.1V2L6 3.2v-.7Z" /></svg>
);
export const TimerIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="8" cy="8.5" r="5.5" /><path d="M8 5.5v3l2 1.2M6.5 1.5h3" />
  </svg>
);
export const CalendarIcon = () => (
  <svg {...base}><path d="M3 2.5A1.5 1.5 0 0 0 1.5 4v8A1.5 1.5 0 0 0 3 13.5h10a1.5 1.5 0 0 0 1.5-1.5V4A1.5 1.5 0 0 0 13 2.5H3Zm.5 3h9V12h-9V5.5Z" /></svg>
);
export const SpeakerIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6.200v3.600h2.400L8 12.800V3.200L4.400 6.200H2Z" /><path d="M10.200 5.800a3 3 0 0 1 0 4.400M12 4a5.400 5.400 0 0 1 0 8" />
  </svg>
);
export const GearIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
    <circle cx="8" cy="8" r="2.100" />
    <path d="M7 1.500h2l.4 1.700 1.100.5 1.500-.9 1.400 1.400-.9 1.500.5 1.100 1.700.4v2l-1.700.4-.5 1.100.9 1.500-1.400 1.400-1.500-.9-1.100.5-.4 1.700H7l-.4-1.700-1.100-.5-1.500.9-1.400-1.400.9-1.500-.5-1.100L1.300 9V7l1.700-.4.5-1.100-.9-1.500 1.400-1.400 1.500.9 1.100-.5L7 1.500Z" />
  </svg>
);
export const BatteryIcon = () => (
  <svg width="22" height="17" viewBox="0 0 22 17" fill="none" aria-hidden>
    <rect x="1" y="4" width="17" height="9" rx="2.600" stroke="currentColor" strokeWidth="1.200" />
    <rect x="2.800" y="5.800" width="13.400" height="5.400" rx="1.400" fill="currentColor" />
    <path d="M19.600 7v3" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" />
  </svg>
);
export const HistoryIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M2.500 8a5.500 5.500 0 1 0 1.700-4M2.500 2.500v3h3M8 5v3.300l2 1.200" />
  </svg>
);
export const ChevronIcon = ({ dir }: { dir: "left" | "right" }) => (
  <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden>
    <path d={dir === "left" ? "M8 2 3 7l5 5" : "M2 2l5 5-5 5"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TrayIcon = () => (
  <svg {...base}><path d="M3.2 2.5h9.6l1.7 6v3.2a1.8 1.8 0 0 1-1.8 1.8H3.3a1.8 1.8 0 0 1-1.8-1.8V8.5l1.7-6Zm-.2 6.2v.2h3.1c.4 1.1 1 1.7 1.9 1.7s1.500-.6 1.900-1.700H13v-.2l-1-3.700H4l-1 3.700Z" fillRule="evenodd" /></svg>
);
export const ClipboardIcon = () => (
  <svg {...base}><path d="M5.5 1.5h5v1.2H12A1.5 1.5 0 0 1 13.500 4.200v8.800A1.500 1.500 0 0 1 12 14.500H4A1.500 1.500 0 0 1 2.500 13V4.200A1.500 1.500 0 0 1 4 2.700h1.500V1.500Zm1 1.200v1.100h3V2.700h-3Z" fillRule="evenodd" /></svg>
);
export const QuoteIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
    <path d="M2.500 3.500a1.500 1.500 0 0 1 1.500-1.500h8a1.500 1.500 0 0 1 1.500 1.500v6a1.500 1.500 0 0 1-1.500 1.500H8.500L5 14v-3H4a1.500 1.500 0 0 1-1.500-1.500v-6Z" />
    <path d="M6 6.500h1.200V8M9.200 6.500h1.200V8" strokeLinecap="round" />
  </svg>
);
export const WebcamIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <circle cx="8" cy="6.200" r="4.500" /><circle cx="8" cy="6.200" r="1.600" fill="currentColor" stroke="none" /><path d="M8 10.800v3M5.500 14h5" />
  </svg>
);
