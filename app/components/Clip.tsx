"use client";

import { useEffect, useRef } from "react";

type ClipProps = {
  src: string;
  poster?: string;
  caption?: string;
  /** Load and play straight away; for the clip at the top of a page. */
  priority?: boolean;
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * A short, silent, looping screen recording. It plays only while on screen,
 * and stays on its first frame for people who ask for reduced motion.
 */
export function Clip({ src, poster, caption, priority = false }: ClipProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia(REDUCED_MOTION).matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="mt-8">
      <div className="overflow-hidden rounded-xl border border-line bg-paper">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          aria-label={caption}
          className="block h-auto w-full"
        />
      </div>
      {caption && <figcaption className="mt-3 text-[13px] leading-relaxed text-faint">{caption}</figcaption>}
    </figure>
  );
}
