'use client';

import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/cn";
import type { CateringNavTab } from "@/lib/catering/catering.mock";

type CateringStickyNavProps = {
  tabs: CateringNavTab[];
};

const pillBase =
  "inline-flex shrink-0 items-center justify-center rounded-full border px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.45em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80";

export default function CateringStickyNav({ tabs }: CateringStickyNavProps) {
  const sortedTabs = useMemo(
    () => [...tabs].sort((a, b) => a.order - b.order),
    [tabs],
  );
  const [activeId, setActiveId] = useState(sortedTabs[0]?.anchorId);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mediaQuery.matches);
    updateMotion();

    const handleChange = () => updateMotion();

    if ("addEventListener" in mediaQuery) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    const sections = sortedTabs
      .map((tab) => document.getElementById(tab.anchorId))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0.25 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sortedTabs]);

  const handleNavigation = (anchorId: string) => {
    const target = document.getElementById(anchorId);
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveId(anchorId);
  };

  return (
    <nav
      aria-label="Catering secondary navigation"
      className="sticky z-40"
      style={{ top: "calc(var(--pf-header-height, 0px) + 1rem)" }}
    >
      <div className="mx-auto flex max-w-6xl px-3 sm:px-4">
        <div
          className="flex w-full items-center gap-4 overflow-hidden rounded-[40px] border border-white/15 bg-[#010915]/80 px-4 py-3 shadow-[0_40px_100px_rgba(0,0,0,0.75)] backdrop-blur-[28px]"
          role="tablist"
          aria-label="Catering sections"
        >
          <span className="hidden text-[0.65rem] uppercase tracking-[0.7em] text-white/50 sm:inline-flex">
            Navigate
          </span>
          <div
            className="flex w-full gap-3 overflow-x-auto pb-1"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {sortedTabs.map((tab) => {
              const isActive = activeId === tab.anchorId;
              return (
                <button
                  key={tab.anchorId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={tab.anchorId}
                  onClick={() => handleNavigation(tab.anchorId)}
                  style={{ scrollSnapAlign: "start" }}
                  className={cn(
                    pillBase,
                    "border-white/10 bg-white/5 text-white/60 hover:text-white",
                    isActive &&
                      "border-transparent bg-gradient-to-r from-[#ff4a9d] via-[#ff79b8] to-[#ff4a9d] text-white shadow-[0_20px_60px_rgba(255,76,123,0.45)]",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
