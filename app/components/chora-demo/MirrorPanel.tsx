"use client";

import { SLOT } from "./MusicView";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "live" | "unavailable";

/**
 * The notch's mirror. Asks the browser for the camera only while this panel is
 * showing, keeps the video on the device, and stops the camera when it closes.
 */
export function MirrorPanel({ active }: { active: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (!active) return;
    const element = video.current;
    let stream: MediaStream | null = null;
    let cancelled = false;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        if (element) element.srcObject = stream;
        setStatus("live");
      } catch {
        if (!cancelled) setStatus("unavailable");
      }
    }
    start();

    return () => {
      cancelled = true;
      stream?.getTracks().forEach((track) => track.stop());
      if (element) element.srcObject = null;
      setStatus("idle");
    };
  }, [active]);

  return (
    <div
      className="absolute overflow-hidden rounded-[14px] bg-[#1c1c1e]"
      style={{ left: SLOT.left, top: SLOT.top, width: SLOT.width, height: SLOT.height }}
    >
      <video
        ref={video}
        autoPlay
        muted
        playsInline
        aria-label="Your camera, mirrored"
        className="h-full w-full object-cover transition-opacity duration-300"
        style={{ transform: "scaleX(-1)", opacity: status === "live" ? 1 : 0 }}
      />
      {status !== "live" && (
        <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-[11px] leading-snug text-[#8e8e93]">
          {status === "unavailable"
            ? "Camera unavailable. Allow access in your browser to see the mirror."
            : "Starting camera…"}
        </p>
      )}
    </div>
  );
}
