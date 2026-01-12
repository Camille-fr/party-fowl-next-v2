'use client';

import { useCallback, useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/cn";
import type { LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./LocationDetailsStickyNav.module.css";

type StickyTab = LocationDetailsPageData["stickyTabs"][number];

type LocationDetailsStickyNavProps = {
  tabs: StickyTab[];
};

export default function LocationDetailsStickyNav({ tabs }: LocationDetailsStickyNavProps) {
  const orderedTabs = useMemo(
    () => [...tabs].sort((a, b) => a.order - b.order),
    [tabs],
  );
  const [activeId, setActiveId] = useState(orderedTabs[0]?.anchorId ?? "");

  const handleScroll = useCallback(() => {
    let nextActive = orderedTabs[0]?.anchorId ?? "";
    const threshold = 140;

    for (const tab of orderedTabs) {
      const target = document.getElementById(tab.anchorId);
      if (!target) {
        continue;
      }
      const rect = target.getBoundingClientRect();
      if (rect.top - threshold <= 0) {
        nextActive = tab.anchorId;
      } else {
        break;
      }
    }

    setActiveId(nextActive);
  }, [orderedTabs]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = useCallback((anchorId: string) => {
    const element = document.getElementById(anchorId);
    if (!element) {
      return;
    }

    element.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className={styles.sticky} role="tablist" aria-label="Location sections">
      {orderedTabs.map((tab) => (
        <button
          key={tab.anchorId}
          type="button"
          className={cn(styles.tab, activeId === tab.anchorId && styles.active)}
          role="tab"
          aria-selected={activeId === tab.anchorId}
          onClick={() => scrollTo(tab.anchorId)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
