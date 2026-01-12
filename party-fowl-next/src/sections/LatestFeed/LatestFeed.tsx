'use client';

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";

import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { HomeNewsUpdate, WhatsHotCategory, WhatsHotPayload } from "@/content/home.mock";
import WhatsHotCard from "./WhatsHotCard";
import styles from "./LatestFeed.module.css";

const FILTER_ALIAS: Record<string, string> = {
  all: "all",
  event: "events",
  events: "events",
  deal: "give-use",
  deals: "give-use",
  give: "give-use",
  "give-use": "give-use",
  new: "new",
};

const DEFAULT_ALL_CATEGORY: WhatsHotCategory = {
  value: "all",
  label: "All",
  backgroundColor: "#ffffff",
  borderColor: "rgba(255, 255, 255, 0.85)",
  textColor: "#03060b",
  glowColor: "rgba(0, 0, 0, 0.25)",
  haloColor: "rgba(255, 255, 255, 0.25)",
};

const normalizeFilterKey = (value?: string) =>
  (value ?? "").toString().trim().toLowerCase();

const aliasFilterKey = (value?: string) => {
  const normalized = normalizeFilterKey(value);
  if (!normalized) {
    return "";
  }
  return FILTER_ALIAS[normalized] ?? normalized;
};

const getFilterValuesForItem = (item: HomeNewsUpdate) => {
  const values = new Set<string>();
  const collect = (source?: string | string[]) => {
    if (!source) {
      return;
    }
    if (Array.isArray(source)) {
      source.forEach((candidate) => {
        const key = aliasFilterKey(candidate);
        if (key) {
          values.add(key);
        }
      });
      return;
    }
    const key = aliasFilterKey(source);
    if (key) {
      values.add(key);
    }
  };
  collect(item.category);
  item.tags?.forEach((tag) => {
    const key = aliasFilterKey(tag);
    if (key) {
      values.add(key);
    }
  });
  return Array.from(values);
};

const getUsedFilterKeys = (items: HomeNewsUpdate[]) => {
  const keys = new Set<string>();
  items.forEach((item) => {
    getFilterValuesForItem(item).forEach((value) => keys.add(value));
  });
  return keys;
};

const filterMatches = (news: HomeNewsUpdate, filter: string) => {
  const normalizedFilter = aliasFilterKey(filter);
  if (!normalizedFilter || normalizedFilter === "all") {
    return true;
  }
  return getFilterValuesForItem(news).includes(normalizedFilter);
};

type FilterChip = WhatsHotCategory & {
  normalizedValue: string;
};

const buildFilters = (categories: WhatsHotCategory[], items: HomeNewsUpdate[]) => {
  const usedKeys = getUsedFilterKeys(items);
  const seen = new Set<string>();
  const chips: FilterChip[] = [];
  categories?.forEach((category) => {
    const normalizedValue = aliasFilterKey(category.value);
    if (!normalizedValue || seen.has(normalizedValue)) {
      return;
    }
    if (normalizedValue !== "all" && !usedKeys.has(normalizedValue)) {
      return;
    }
    seen.add(normalizedValue);
    chips.push({
      ...category,
      normalizedValue,
    });
  });
  if (!seen.has("all")) {
    chips.unshift({
      ...DEFAULT_ALL_CATEGORY,
      normalizedValue: "all",
    });
  }
  return chips;
};

const TITLE_LINES = ["What’s Hot", "Right Now."];

const CAROUSEL_SCROLL_RATIO = 0.75;
const MAX_CAROUSEL_SCROLL = 520;

const renderTitleLine = (line: string) => (
  <span key={line} className={styles.latestTitleLine} data-title-line>
    {Array.from(line).map((character, index) => (
      <span key={`${line}-${index}`} className={cn(styles.ltLetter, "lt-letter")}>
        {character === " " ? "\u00A0" : character}
      </span>
    ))}
  </span>
);

type LetterState = {
  s: number;
  dy: number;
  rot: number;
  z: number;
  g: number;
};

const useLatestTitleWave = (titleRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }
    const titleElement = titleRef.current;
    if (!titleElement) {
      return undefined;
    }
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    if (motionQuery.matches || !pointerQuery.matches) {
      return undefined;
    }

    const lines = Array.from(
      titleElement.querySelectorAll<HTMLElement>("[data-title-line]"),
    );
    const cleanups = lines.map((line) => {
      if (!line || line.dataset.waveAttached === "1") {
        return () => {};
      }

      line.dataset.waveAttached = "1";
      const letters = Array.from(line.querySelectorAll<HTMLElement>(".lt-letter"));
      if (!letters.length) {
        return () => {};
      }

      const N = letters.length;
      const state: LetterState[] = Array.from({ length: N }, () => ({
        s: 1,
        dy: 0,
        rot: 0,
        z: 0,
        g: 0,
      }));
      const target: LetterState[] = Array.from({ length: N }, () => ({
        s: 1,
        dy: 0,
        rot: 0,
        z: 0,
        g: 0,
      }));
      let inside = false;
      let rafId = 0;

      const computeTargets = (idx: number) => {
        const baseMaxBoost = 0.35;
        const falloff = 0.92;
        const maxTilt = 2.0;
        const rect = line.getBoundingClientRect();
        const headroom = Math.max(0, rect.top);
        const safety = Math.max(0, Math.min(1, headroom / 90));
        const maxBoost = baseMaxBoost * safety;
        for (let j = 0; j < N; j += 1) {
          const distance = idx < 0 ? Infinity : Math.abs(j - idx);
          const boost = idx < 0 ? 0 : maxBoost * Math.exp(-distance * falloff);
          const scale = 1 + boost;
          const dy =
            idx < 0
              ? 0
              : 1.5 * Math.exp(-distance * 1.08) * (boost / Math.max(0.0001, maxBoost));
          const rotation =
            idx < 0
              ? 0
              : (j < idx ? -1 : 1) *
                maxTilt *
                Math.exp(-distance * 0.85) *
                (j === idx ? 0 : 1);
          const zIndex = idx < 0 ? 0 : 50 - distance;
          const glow =
            idx < 0
              ? 0
              : Math.max(0, Math.min(1, (boost / Math.max(0.0001, maxBoost)) * 1));
          target[j].s = scale;
          target[j].dy = dy;
          target[j].rot = rotation;
          target[j].z = zIndex;
          target[j].g = glow;
        }
      };

      const animate = () => {
        let moving = false;
        const k = 0.22;
        for (let j = 0; j < N; j += 1) {
          const st = state[j];
          const tg = target[j];
          st.s += (tg.s - st.s) * k;
          st.dy += (tg.dy - st.dy) * k;
          st.rot += (tg.rot - st.rot) * k;
          st.z += (tg.z - st.z) * k;
          st.g += (tg.g - st.g) * 0.28;
          const letter = letters[j];
          letter.style.setProperty("--scale", st.s.toFixed(3));
          letter.style.setProperty("--dy", `${st.dy.toFixed(2)}px`);
          letter.style.setProperty("--rot", `${st.rot.toFixed(2)}deg`);
          letter.style.setProperty("--z", st.z.toFixed(0));
          letter.style.setProperty("--glow", st.g.toFixed(3));
          if (
            Math.abs(tg.s - st.s) > 0.002 ||
            Math.abs(tg.dy - st.dy) > 0.02 ||
            Math.abs(tg.rot - st.rot) > 0.02
          ) {
            moving = true;
          }
        }
        if (moving || inside) {
          rafId = window.requestAnimationFrame(animate);
        } else {
          rafId = 0;
        }
      };

      const ensureAnimation = () => {
        if (!rafId) {
          rafId = window.requestAnimationFrame(animate);
        }
      };

      const nearestIndexFromX = (clientX: number) => {
        let bestIdx = -1;
        let bestDistance = Infinity;
        for (let j = 0; j < N; j += 1) {
          const rect = letters[j].getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const distance = Math.abs(clientX - centerX);
          if (distance < bestDistance) {
            bestDistance = distance;
            bestIdx = j;
          }
        }
        return bestIdx;
      };

      const handlePointerEnter = () => {
        inside = true;
        ensureAnimation();
      };

      const handlePointerMove = (event: PointerEvent) => {
        inside = true;
        computeTargets(nearestIndexFromX(event.clientX));
        ensureAnimation();
      };

      const handlePointerLeave = () => {
        inside = false;
        computeTargets(-1);
        ensureAnimation();
      };

      line.addEventListener("pointerenter", handlePointerEnter);
      line.addEventListener("pointermove", handlePointerMove);
      line.addEventListener("pointerleave", handlePointerLeave);

      computeTargets(-1);
      ensureAnimation();

      return () => {
        line.removeEventListener("pointerenter", handlePointerEnter);
        line.removeEventListener("pointermove", handlePointerMove);
        line.removeEventListener("pointerleave", handlePointerLeave);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
      };
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [titleRef]);
};

type LatestFeedProps = {
  payload: WhatsHotPayload;
};

export default function LatestFeed({ payload }: LatestFeedProps) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const safeItems = useMemo(() => payload?.items ?? [], [payload?.items]);
  const filters = useMemo(
    () => buildFilters(payload?.categories ?? [], safeItems),
    [payload?.categories, safeItems],
  );
  useLatestTitleWave(titleRef);
  const initialFilterValue = filters[0]?.normalizedValue ?? "all";
  const [activeFilter, setActiveFilter] = useState<string>(
    () => initialFilterValue,
  );

  useEffect(() => {
    setActiveFilter(initialFilterValue);
  }, [initialFilterValue]);

  const filteredItems = useMemo(
    () => safeItems.filter((item) => filterMatches(item, activeFilter)),
    [safeItems, activeFilter],
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateNavState = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    const threshold = 2;
    setCanScrollPrev(track.scrollLeft > threshold);
    setCanScrollNext(track.scrollLeft < maxScrollLeft - threshold);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const handleScroll = () => updateNavState();
    track.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    const frame = window.requestAnimationFrame(handleScroll);

    return () => {
      track.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [updateNavState, filteredItems.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    track.scrollLeft = 0;
    const frame = window.requestAnimationFrame(updateNavState);
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [filteredItems.length, updateNavState]);

  const handleCarouselNav = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const scrollCapacity = track.scrollWidth - track.clientWidth;
    if (scrollCapacity <= 0) {
      updateNavState();
      return;
    }
    const step = Math.min(track.clientWidth * CAROUSEL_SCROLL_RATIO, MAX_CAROUSEL_SCROLL);
    const unapplied =
      direction === "next" ? track.scrollLeft + step : track.scrollLeft - step;
    const target = Math.max(0, Math.min(unapplied, scrollCapacity));
    track.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <section id="home-slide-05" aria-labelledby="slide-05-title" className={styles.latestSection}>
      <div className={styles.latestBottomFade} aria-hidden="true" />
      <div className={styles.latestSurface}>
        <div className={styles.latestSurfaceGlow} aria-hidden="true" />
        <header className={styles.latestHeader}>
          <p className={styles.latestKicker}>The Latest</p>
          <h2
            id="slide-05-title"
            ref={titleRef}
            className={styles.latestTitle}
            style={{
              fontFamily:
                "var(--font-ashwood-condensed, 'AshwoodCondensed'), var(--font-adrenaline, 'Adrenaline'), sans-serif",
            }}
          >
            {TITLE_LINES.map((line) => renderTitleLine(line))}
          </h2>
          <p className={styles.latestCopy}>
            The news, events, and moments you don’t want to miss. Scroll through the freshest updates in neon detail.
          </p>
          <div
            className={styles.latestFilters}
            role="tablist"
            aria-label="Filter what’s hot"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.normalizedValue;
              const filterStyle = {
                "--filter-border": filter.borderColor,
                "--filter-background": filter.backgroundColor,
                "--filter-text": filter.textColor,
                "--filter-glow": filter.glowColor,
                "--filter-halo": filter.haloColor,
              } as CSSProperties;
              return (
                <button
                  key={filter.normalizedValue}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-active={isActive ? "true" : "false"}
                  data-filter={filter.normalizedValue}
                  data-filter-key={filter.normalizedValue}
                  onClick={() => setActiveFilter(filter.normalizedValue)}
                  className={styles.latestFilterBtn}
                  style={filterStyle}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </header>
        <div className={styles.latestCarousel} aria-label="Latest drop carousel">
          <button
            type="button"
            className={styles.latestCarouselNav}
            onClick={() => handleCarouselNav("prev")}
            aria-label="Scroll the carousel backwards"
            disabled={!canScrollPrev}
          >
            ‹
          </button>
          <div className={styles.latestCarouselViewport}>
            {filteredItems.length === 0 ? (
              <div className={styles.latestEmptyState}>
                No updates for this category yet.
              </div>
            ) : (
              <div
                ref={trackRef}
                className={styles.latestCarouselTrack}
                role="region"
                aria-label="Latest updates carousel"
              >
                {filteredItems.map((item) => (
                  <WhatsHotCard key={`${item.title}-${item.date}`} item={item} />
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            className={styles.latestCarouselNav}
            onClick={() => handleCarouselNav("next")}
            aria-label="Scroll the carousel forwards"
            disabled={!canScrollNext}
          >
            ›
          </button>
        </div>
        <div className={styles.latestCta}>
          <Link
            href={routes.eventsDeals}
            className={styles.menuCta}
            aria-label="View all events and deals"
          >
            <span className={styles.btnLabel}>View All Events & Deals</span>
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
