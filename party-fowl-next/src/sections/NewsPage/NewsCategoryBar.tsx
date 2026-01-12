'use client';

import { useEffect, useMemo, useRef, type CSSProperties, type KeyboardEvent } from "react";

import { cn } from "@/lib/cn";
import type { NewsCategory } from "@/lib/news/news.mock";

import styles from "./NewsCategoryBar.module.css";

type NewsCategoryBarProps = {
  categories: NewsCategory[];
  activeSlug: string;
  onSelect: (slug: string) => void;
  controlsId?: string;
};

type Pill = {
  slug: string;
  label: string;
  accent?: string;
};

export default function NewsCategoryBar({
  categories,
  activeSlug,
  onSelect,
  controlsId = "news-items-grid",
}: NewsCategoryBarProps) {
  const pillRowRef = useRef<HTMLDivElement | null>(null);
  const pillButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pills = useMemo<Pill[]>(() => {
    const sorted = [...categories].sort((a, b) => a.order - b.order);
    const base: Pill[] = [{ slug: "all", label: "All", accent: "#9be3ff" }];
    return [
      ...base,
      ...sorted.map((category) => ({
        slug: category.slug,
        label: category.label,
        accent: category.accent,
      })),
    ];
  }, [categories]);

  useEffect(() => {
    // Keep visible pill within scroll area when active changes.
    const row = pillRowRef.current;
    const activeIndex = pills.findIndex((pill) => pill.slug === activeSlug);
    const button = pillButtonRefs.current[activeIndex];

    if (row && button) {
      const { offsetLeft, offsetWidth } = button;
      const rowScroll = row.scrollLeft;
      const rowWidth = row.offsetWidth;
      if (offsetLeft < rowScroll) {
        row.scrollTo({ left: offsetLeft - 12, behavior: "smooth" });
      } else if (offsetLeft + offsetWidth > rowScroll + rowWidth) {
        row.scrollTo({
          left: offsetLeft - rowWidth + offsetWidth + 12,
          behavior: "smooth",
        });
      }
    }
  }, [activeSlug, pills]);

  const focusByOffset = (currentIndex: number, offset: number) => {
    const targetIndex = (currentIndex + offset + pills.length) % pills.length;
    pillButtonRefs.current[targetIndex]?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const key = event.key;
    if (key === "ArrowRight") {
      event.preventDefault();
      focusByOffset(index, 1);
    } else if (key === "ArrowLeft") {
      event.preventDefault();
      focusByOffset(index, -1);
    } else if (key === "Home") {
      event.preventDefault();
      pillButtonRefs.current[0]?.focus();
    } else if (key === "End") {
      event.preventDefault();
      pillButtonRefs.current[pills.length - 1]?.focus();
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      onSelect(pills[index].slug);
    }
  };

  return (
    <nav className={styles.bar} aria-label="News filters">
      <div
        ref={pillRowRef}
        className={styles.pillRow}
        role="tablist"
        aria-label="News categories"
      >
        {pills.map((pill, index) => {
        const isActive = activeSlug === pill.slug;
        const pillAccent = pill.accent ?? "#9be3ff";
        const accentGlow =
          pillAccent.length === 7 ? `${pillAccent}40` : pillAccent;
        const accentStyle = {
          "--pill-accent": pillAccent,
          "--pill-glow": accentGlow,
        } as CSSProperties;

          return (
        <button
          key={pill.slug}
          ref={(node) => {
            pillButtonRefs.current[index] = node;
          }}
          type="button"
          role="tab"
          aria-selected={isActive}
          aria-controls={controlsId}
          className={cn(styles.pill, isActive && styles.active)}
          style={accentStyle}
          onClick={() => onSelect(pill.slug)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
              {pill.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
