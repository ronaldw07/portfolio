"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { Dot } from "./Dot";

/** Height of the bar, matching h-16. */
const NAV_HEIGHT_PX = 64;

export function Nav() {
  const pathname = usePathname();
  const isCaseStudy = pathname.startsWith("/work/");
  const [lifted, setLifted] = useState(false);
  // The home page opens with the name drawn large, so the small one waits until that has scrolled away.
  const [pastIntro, setPastIntro] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setLifted(window.scrollY > 24);
      const intro = document.getElementById("intro");
      setPastIntro(!intro || intro.getBoundingClientRect().bottom < NAV_HEIGHT_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300"
      style={{
        backgroundColor: lifted ? "color-mix(in srgb, var(--background) 82%, transparent)" : "transparent",
        borderColor: lifted ? "var(--line)" : "transparent",
        backdropFilter: lifted ? "saturate(140%) blur(12px)" : "none",
      }}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          aria-hidden={!pastIntro}
          tabIndex={pastIntro ? undefined : -1}
          className={`pressable inline-flex items-center gap-2.5 font-serif text-[17px] tracking-tight transition-opacity duration-300 ${
            pastIntro ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <Dot />
          {site.name}
        </Link>

        <div className="flex items-center gap-6 text-[13px] text-muted sm:gap-8">
          {isCaseStudy ? (
            <Link href="/#work" className="pressable link-underline tap-target">
              All work
            </Link>
          ) : (
            navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="pressable link-underline hidden tap-target sm:inline">
                {link.label}
              </Link>
            ))
          )}
          <a
            href={site.links.resume}
            target="_blank"
            rel="noreferrer"
            className="pressable link-underline tap-target text-foreground"
          >
            Resume
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="pressable link-underline tap-target text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </nav>
    </header>
  );
}
