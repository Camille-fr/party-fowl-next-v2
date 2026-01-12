'use client';

import type { RefObject } from "react";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/cn";
import type { HomeHighlight } from "@/content/home.mock";

import styles from "./MenuCarousel.module.css";

const MENU_CTA_HREF = "/menu";
const MENU_CTA_LABEL_DESKTOP = "EXPLORE FULL MENU";
const MENU_CTA_LABEL_MOBILE = "VIEW FULL MENU";
const DESKTOP_SUBTEXT = "Scroll to explore menu categories.";
const MOBILE_SUBTEXT = "Swipe to explore menu categories.";
const TITLE_LINES = ["MENU", "HIGHLIGHTS"];
const neonTitleShadow =
  "0 0 2px rgba(255, 64, 64, 0.75), 0 0 6px rgba(255, 64, 64, 0.70), 0 0 12px rgba(244, 0, 18, 0.60), 0 0 18px rgba(244, 0, 18, 0.45)";
const wrapProgress = (value: number) => {
  const remainder = value % 1;
  return remainder < 0 ? remainder + 1 : remainder;
};

type MenuCarouselProps = {
  highlights: HomeHighlight[];
};

type TrackItem = {
  highlight: HomeHighlight;
  clone?: "before" | "after";
  key: string;
};

const renderTitleLine = (line: string, variantClass?: string) => (
  <span
    key={line}
    className={cn(styles.menuTitleLine, variantClass)}
    style={{ textShadow: neonTitleShadow }}
  >
    {line.split("").map((char, charIndex) => (
      <span key={`${line}-${charIndex}`} className={styles.menuLetter}>
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </span>
);

type ViewportVariant = "desktop" | "mobile";
const DESKTOP_MIN_WIDTH = 1024;

const useViewportVariant = () => {
  const [variant, setVariant] = useState<ViewportVariant>(() => {
    if (typeof window === "undefined") {
      return "desktop";
    }
    return window.innerWidth >= DESKTOP_MIN_WIDTH ? "desktop" : "mobile";
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const matcher = window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`);
    const handleChange = () => {
      setVariant(matcher.matches ? "desktop" : "mobile");
    };
    handleChange();
    if (typeof matcher.addEventListener === "function") {
      matcher.addEventListener("change", handleChange);
    } else {
      matcher.addListener(handleChange);
    }
    return () => {
      if (typeof matcher.removeEventListener === "function") {
        matcher.removeEventListener("change", handleChange);
      } else {
        matcher.removeListener(handleChange);
      }
    };
  }, []);

  return variant;
};

type LetterState = {
  s: number;
  dy: number;
  rot: number;
  z: number;
  g: number;
};

const attachMenuTitleWave = (lineEl: HTMLElement) => {
  if (!lineEl || lineEl.dataset.splitLetters === "1") {
    return () => {};
  }

  lineEl.dataset.splitLetters = "1";
  const letters = Array.from(lineEl.querySelectorAll<HTMLElement>(`.${styles.menuLetter}`));
  if (!letters.length) {
    return () => {};
  }

  const N = letters.length;
  const state = new Array<LetterState>(N).fill(null).map(() => ({
    s: 1,
    dy: 0,
    rot: 0,
    z: 0,
    g: 0,
  }));
  const target = new Array<LetterState>(N).fill(null).map(() => ({
    s: 1,
    dy: 0,
    rot: 0,
    z: 0,
    g: 0,
  }));

  let rafId: number | null = null;
  let inside = false;

  const computeTargets = (activeIdx: number) => {
    const baseMaxBoost = 0.35;
    const falloff = 0.92;
    const maxTilt = 2.0;
    const rect = lineEl.getBoundingClientRect();
    const headroom = Math.max(0, rect.top);
    const safety = Math.max(0.86, Math.min(1, headroom / 90));
    const maxBoost = baseMaxBoost * safety;

    for (let j = 0; j < N; j++) {
      const d = activeIdx < 0 ? Infinity : Math.abs(j - activeIdx);
      const boost = activeIdx < 0 ? 0 : maxBoost * Math.exp(-d * falloff);
      const s = 1 + boost;
      const dy =
        activeIdx < 0
          ? 0
          : 1.5 * Math.exp(-d * 1.08) * (boost / Math.max(0.0001, maxBoost));
      const rot =
        activeIdx < 0
          ? 0
          : (j < activeIdx ? -1 : 1) *
            maxTilt *
            Math.exp(-d * 0.85) *
            (j === activeIdx ? 0 : 1);
      const z = 50 - (activeIdx < 0 ? 0 : d);
      const g =
        activeIdx < 0
          ? 0
          : Math.max(0, Math.min(1, (boost / Math.max(0.0001, maxBoost)) * 1.0));

      target[j].s = s;
      target[j].dy = dy;
      target[j].rot = rot;
      target[j].z = z;
      target[j].g = g;
    }
  };

  const animate = () => {
    let moving = false;
    const k = 0.22;
    for (let j = 0; j < N; j++) {
      const st = state[j];
      const tg = target[j];
      st.s += (tg.s - st.s) * k;
      st.dy += (tg.dy - st.dy) * k;
      st.rot += (tg.rot - st.rot) * k;
      st.z += (tg.z - st.z) * k;
      st.g += (tg.g - st.g) * 0.28;

      const el = letters[j];
      el.style.setProperty("--scale", st.s.toFixed(3));
      el.style.setProperty("--dy", `${st.dy.toFixed(2)}px`);
      el.style.setProperty("--rot", `${st.rot.toFixed(2)}deg`);
      el.style.setProperty("--z", `${st.z.toFixed(0)}`);
      el.style.setProperty("--glow", st.g.toFixed(3));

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
      rafId = null;
    }
  };

  const ensureAnimation = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(animate);
    }
  };

  const nearestIndexFromClientX = (clientX: number) => {
    let best = -1;
    let bestDistance = Infinity;
    for (let j = 0; j < N; j++) {
      const rect = letters[j].getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(clientX - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = j;
      }
    }
    return best;
  };

  const handlePointerEnter = () => {
    inside = true;
  };

  const handlePointerMove = (event: PointerEvent) => {
    inside = true;
    const idx = nearestIndexFromClientX(event.clientX);
    computeTargets(idx);
    ensureAnimation();
  };

  const handlePointerLeave = () => {
    inside = false;
    computeTargets(-1);
    ensureAnimation();
  };

  lineEl.addEventListener("pointerenter", handlePointerEnter);
  lineEl.addEventListener("pointermove", handlePointerMove);
  lineEl.addEventListener("pointerleave", handlePointerLeave);

  computeTargets(-1);

  return () => {
    lineEl.removeEventListener("pointerenter", handlePointerEnter);
    lineEl.removeEventListener("pointermove", handlePointerMove);
    lineEl.removeEventListener("pointerleave", handlePointerLeave);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }
  };
};

const useMenuTitleWave = (titleRef: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const titleEl = titleRef.current;
    if (!titleEl) {
      return undefined;
    }
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !pointerFine) {
      return undefined;
    }

    const lines = Array.from(
      titleEl.querySelectorAll<HTMLElement>(`.${styles.menuTitleLine}`),
    );
    const cleanups = lines.map((line) => attachMenuTitleWave(line));

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [titleRef]);
};

type TitleStackProps = {
  lineClasses: [string, string];
  titleRef?: RefObject<HTMLDivElement | null>;
};
const TitleStack = ({ lineClasses, titleRef }: TitleStackProps) => (
  <div ref={titleRef} className={styles.menuTitle}>
    {TITLE_LINES.map((line, idx) => renderTitleLine(line, lineClasses[idx]))}
  </div>
);

type ExploreCtaProps = {
  className?: string;
  label?: string;
};
const ExploreCta = ({ className, label = MENU_CTA_LABEL_DESKTOP }: ExploreCtaProps) => (
  <Link href={MENU_CTA_HREF} className={cn(styles.menuCta, className)}>
    <span>{label}</span>
    <span aria-hidden="true" className={styles.arrow}>
      →
    </span>
  </Link>
);

type MobileVariantCopy = {
  description: string;
  imageSrc?: string;
  jumpLabel?: string;
};

const MOBILE_VARIANT_COPY: Record<string, MobileVariantCopy> = {
  brunch: {
    description: "Breakfast favorites with a kick.",
  },
  "for-the-table": {
    description: "Shareable starters for the whole flock.",
  },
  "soups-salads": {
    description: "Fresh bowls and crisp greens.",
    imageSrc: "/assets/home/slide-03/official_Food_images/soups-salads/nashville-hot-cobb.jpg",
  },
  "hot-chicken": {
    description: "Signature heat, Nashville-style.",
    jumpLabel: "NASHVILLE HOT CHICKEN",
  },
  handhelds: {
    description: "Burgers, wraps, and handheld favorites.",
  },
  sides: {
    description: "Add a little extra to any order.",
  },
  "tasty-treats": {
    description: "Save room for something sweet.",
  },
};

function DesktopMenuHighlights({ highlights }: MenuCarouselProps) {
  const clonesCount = highlights.length;
  const trackItems = useMemo<TrackItem[]>(() => {
    const before = highlights.map((highlight, index) => ({
      highlight,
      clone: "before" as const,
      key: `before-${highlight.category ?? highlight.name}-${index}`,
    }));
    const real = highlights.map((highlight, index) => ({
      highlight,
      key: `real-${highlight.category ?? highlight.name}-${index}`,
    }));
    const after = highlights.map((highlight, index) => ({
      highlight,
      clone: "after" as const,
      key: `after-${highlight.category ?? highlight.name}-${index}`,
    }));
    return [...before, ...real, ...after];
  }, [highlights]);

  const titleRef = useRef<HTMLDivElement | null>(null);
  useMenuTitleWave(titleRef);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRailRef = useRef<HTMLDivElement | null>(null);
  const progressKnobRef = useRef<HTMLSpanElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [desktopProgress, setDesktopProgress] = useState(0);
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const desktopProgressStateRef = useRef(0);
  const lastDesktopProgressUpdateRef = useRef(0);
  const activePanelIndexRef = useRef(0);

  const panelWidthRef = useRef(0);
  const autoFrameRef = useRef<number | null>(null);
  const autoLastRef = useRef(0);
  const resumeTimeoutRef = useRef<number | null>(null);
  const resizeTimeoutRef = useRef<number | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startLeftRef = useRef(0);
  const dragDetectedRef = useRef(false);
  const isScrubbingRef = useRef(false);
  const scrubPointerIdRef = useRef<number | null>(null);
  const autoSpeedRef = useRef(90);
  const programmaticScrollRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }
    return () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  useEffect(() => {
    autoSpeedRef.current = prefersReducedMotion ? Math.max(10, 90 * 0.45) : 90;
  }, [prefersReducedMotion]);

  const updatePanelWidth = useCallback(() => {
    const reference = panelRefs.current[clonesCount];
    panelWidthRef.current = reference?.offsetWidth ?? 0;
  }, [clonesCount]);

  const getNormalizedProgress = useCallback(() => {
    const track = trackRef.current;
    const width = panelWidthRef.current;
    if (!track || !width || clonesCount === 0) {
      return 0;
    }
    const totalReal = width * clonesCount;
    const base = width * clonesCount;
    let relative = track.scrollLeft - base;
    relative = ((relative % totalReal) + totalReal) % totalReal;
    return relative / totalReal;
  }, [clonesCount]);

  const updateKnobPosition = useCallback((value: number) => {
    const knob = progressKnobRef.current;
    if (!knob) {
      return;
    }
    const ratio = Math.max(0, Math.min(1, value));
    knob.style.left = `${ratio * 100}%`;
  }, []);

  const updateProgressIndicator = useCallback(
    (value: number) => {
      const normalized = wrapProgress(value);
      const now = performance.now();
      const previousState = desktopProgressStateRef.current;
      desktopProgressStateRef.current = normalized;
      updateKnobPosition(normalized);
      const shouldUpdateState =
        Math.abs(normalized - previousState) > 0.005 ||
        now - lastDesktopProgressUpdateRef.current > 150;
      if (!shouldUpdateState) {
        return normalized;
      }
      lastDesktopProgressUpdateRef.current = now;
      setDesktopProgress(normalized);
      return normalized;
    },
    [setDesktopProgress, updateKnobPosition],
  );

  useEffect(() => {
    updateKnobPosition(0);
  }, [updateKnobPosition]);

  const updateActivePanel = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let bestIndex = 0;
    let bestDistance = Infinity;
    panelRefs.current.forEach((panel, index) => {
      if (!panel) {
        return;
      }
      const rect = panel.getBoundingClientRect();
      const panelCenter = rect.left + rect.width / 2;
      const distance = Math.abs(center - panelCenter);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });
    if (bestIndex === activePanelIndexRef.current) {
      return;
    }
    activePanelIndexRef.current = bestIndex;
    setActivePanelIndex(bestIndex);
  }, []);

  const wrapIfNeeded = useCallback(() => {
    const track = trackRef.current;
    const width = panelWidthRef.current;
    if (!track || !width || clonesCount === 0) {
      return;
    }
    const totalReal = width * clonesCount;
    const leftBoundary = totalReal * 0.5;
    const rightBoundary = totalReal * 2.5;
    if (track.scrollLeft < leftBoundary) {
      track.scrollLeft += totalReal;
    } else if (track.scrollLeft > rightBoundary) {
      track.scrollLeft -= totalReal;
    }
  }, [clonesCount]);

  const scrollToProgress = useCallback(
    (ratio: number) => {
      const normalized = updateProgressIndicator(ratio);
      const track = trackRef.current;
      const width = panelWidthRef.current;
      if (!track || !width || clonesCount === 0) {
        return normalized;
      }
      const totalReal = width * clonesCount;
      const base = width * clonesCount;
      const target = base + normalized * totalReal;
      programmaticScrollRef.current = true;
      track.style.scrollBehavior = "auto";
      track.scrollLeft = target;
      wrapIfNeeded();
      updateActivePanel();
      window.requestAnimationFrame(() => {
        programmaticScrollRef.current = false;
      });
      return normalized;
    },
    [clonesCount, updateActivePanel, updateProgressIndicator, wrapIfNeeded],
  );

  const snapToRealStart = useCallback(() => {
    const track = trackRef.current;
    const width = panelWidthRef.current;
    if (!track || !width || clonesCount === 0) {
      return;
    }
    const peek = Math.min(160, Math.max(72, Math.round(width * 0.22)));
    const offset = Math.max(0, width - peek);
    track.style.scrollBehavior = "auto";
    track.scrollLeft = width * clonesCount + offset;
    wrapIfNeeded();
    updateActivePanel();
    updateProgressIndicator(getNormalizedProgress());
  }, [
    clonesCount,
    wrapIfNeeded,
    updateActivePanel,
    getNormalizedProgress,
    updateProgressIndicator,
  ]);

  const handleResize = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }
    if (resizeTimeoutRef.current) {
      window.clearTimeout(resizeTimeoutRef.current);
    }
    resizeTimeoutRef.current = window.setTimeout(() => {
      updatePanelWidth();
      snapToRealStart();
    }, 120);
  }, [snapToRealStart, updatePanelWidth]);

  const stopAuto = useCallback(() => {
    if (autoFrameRef.current) {
      cancelAnimationFrame(autoFrameRef.current);
      autoFrameRef.current = null;
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (programmaticScrollRef.current) {
      return;
    }
    wrapIfNeeded();
    const normalized = getNormalizedProgress();
    updateProgressIndicator(normalized);
    updateActivePanel();
  }, [getNormalizedProgress, updateActivePanel, updateProgressIndicator, wrapIfNeeded]);

  const step = useCallback(
    (dt: number) => {
      const width = panelWidthRef.current;
      if (!width || clonesCount === 0) {
        return;
      }
      const totalReal = width * clonesCount;
      if (!totalReal) {
        return;
      }
      const delta = (autoSpeedRef.current * dt) / totalReal;
      const normalized = wrapProgress(desktopProgressStateRef.current + delta);
      scrollToProgress(normalized);
    },
    [clonesCount, scrollToProgress],
  );

  const startAuto = useCallback(() => {
    if (prefersReducedMotion || autoFrameRef.current) {
      return;
    }
    const tick = (time: number) => {
      const last = autoLastRef.current || time;
      const dt = Math.min(0.08, Math.max(0, (time - last) / 1000));
      autoLastRef.current = time;
      step(dt);
      autoFrameRef.current = requestAnimationFrame(tick);
    };
    autoLastRef.current = performance.now();
    autoFrameRef.current = requestAnimationFrame(tick);
  }, [prefersReducedMotion, step]);

  const pauseAuto = useCallback(
    (delay = 1600) => {
      stopAuto();
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
      if (prefersReducedMotion) {
        return;
      }
      resumeTimeoutRef.current = window.setTimeout(() => {
        resumeTimeoutRef.current = null;
        startAuto();
      }, delay);
    },
    [prefersReducedMotion, startAuto, stopAuto],
  );

  const progressFromPointer = useCallback((event: PointerEvent) => {
    const rail = progressRailRef.current;
    if (!rail) {
      return 0;
    }
    const rect = rail.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    return rect.width ? x / rect.width : 0;
  }, []);

  useLayoutEffect(() => {
    const handle = requestAnimationFrame(() => {
      updatePanelWidth();
      snapToRealStart();
    });
    return () => cancelAnimationFrame(handle);
  }, [snapToRealStart, updatePanelWidth]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    track.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (resizeTimeoutRef.current) {
        window.clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [handleResize, handleScroll]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        stopAuto();
      } else {
        startAuto();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [startAuto, stopAuto]);

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, [startAuto, stopAuto]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const DRAG_THRESHOLD = 6;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      pauseAuto(2000);
      dragDetectedRef.current = false;
      pointerIdRef.current = event.pointerId;
      startXRef.current = event.clientX;
      startYRef.current = event.clientY;
      startLeftRef.current = track.scrollLeft;
      try {
        track.setPointerCapture(event.pointerId);
      } catch {
        // Silent fail if pointer capture is not available
      }
      setIsDragging(true);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerIdRef.current) {
        return;
      }
      const dx = event.clientX - startXRef.current;
      const dy = event.clientY - startYRef.current;
      if (!dragDetectedRef.current && (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD)) {
        dragDetectedRef.current = true;
      }
      track.scrollLeft = startLeftRef.current - dx;
      handleScroll();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerId !== pointerIdRef.current) {
        return;
      }
      setIsDragging(false);
      dragDetectedRef.current = false;
      pointerIdRef.current = null;
      try {
        track.releasePointerCapture(event.pointerId);
      } catch {
        // ignore
      }
    };

    const onClick = (event: MouseEvent) => {
      if (!dragDetectedRef.current) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      dragDetectedRef.current = false;
    };

    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerUp);
    track.addEventListener("pointercancel", onPointerUp);
    track.addEventListener("pointerleave", onPointerUp);
    track.addEventListener("click", onClick, true);

    return () => {
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerUp);
      track.removeEventListener("pointercancel", onPointerUp);
      track.removeEventListener("pointerleave", onPointerUp);
      track.removeEventListener("click", onClick, true);
    };
  }, [handleScroll, pauseAuto]);

  useEffect(() => {
    const rail = progressRailRef.current;
    const knob = progressKnobRef.current;
    if (!rail || !knob) {
      return;
    }

    const onRailDown = (event: PointerEvent) => {
      pauseAuto(2000);
      isScrubbingRef.current = true;
      scrubPointerIdRef.current = event.pointerId;
      scrollToProgress(progressFromPointer(event));
      if (event.pointerId != null) {
        try {
          rail.setPointerCapture(event.pointerId);
        } catch {
          // ignore
        }
      }
      event.preventDefault();
    };

    const onRailMove = (event: PointerEvent) => {
      if (!isScrubbingRef.current) {
        return;
      }
      scrollToProgress(progressFromPointer(event));
    };

    const endScrub = () => {
      if (!isScrubbingRef.current) {
        return;
      }
      isScrubbingRef.current = false;
      if (scrubPointerIdRef.current != null) {
        try {
          rail.releasePointerCapture(scrubPointerIdRef.current);
        } catch {
          // ignore
        }
      }
      scrubPointerIdRef.current = null;
    };

    rail.addEventListener("pointerdown", onRailDown);
    rail.addEventListener("pointermove", onRailMove);
    knob.addEventListener("pointerdown", onRailDown);
    knob.addEventListener("pointermove", onRailMove);
    window.addEventListener("pointerup", endScrub);
    window.addEventListener("pointercancel", endScrub);

    return () => {
      rail.removeEventListener("pointerdown", onRailDown);
      rail.removeEventListener("pointermove", onRailMove);
      knob.removeEventListener("pointerdown", onRailDown);
      knob.removeEventListener("pointermove", onRailMove);
      window.removeEventListener("pointerup", endScrub);
      window.removeEventListener("pointercancel", endScrub);
    };
  }, [progressFromPointer, pauseAuto, scrollToProgress]);

  useEffect(() => () => {
    stopAuto();
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    if (resizeTimeoutRef.current) {
      window.clearTimeout(resizeTimeoutRef.current);
    }
  }, [stopAuto]);

  const normalizedActivePanelIndex = highlights.length
    ? ((activePanelIndex % highlights.length) + highlights.length) % highlights.length
    : 0;
  const desktopProgressPercent = Math.round(Math.max(0, Math.min(1, desktopProgress)) * 100);
  const desktopAriaValueText = `Slide ${normalizedActivePanelIndex + 1} of ${highlights.length}`;

  return (
    <div className={cn(styles.desktopVariant, styles.desktopSlide)}>
      <aside className={styles.fixedLeft} aria-hidden="false">
        <div className={styles.titleBox}>
          <TitleStack
            lineClasses={[styles.desktopLine1, styles.desktopLine2]}
            titleRef={titleRef}
          />
          <p className={styles.subtext}>{DESKTOP_SUBTEXT}</p>
          <ExploreCta className={styles.desktopCta} label={MENU_CTA_LABEL_DESKTOP} />
        </div>
      </aside>

      <div className={styles.desktopTrackArea}>
        <div
          ref={trackRef}
          role="list"
          aria-label="Carousel menu categories"
          className={cn(styles.track, { [styles.dragging]: isDragging })}
        >
          {trackItems.map((item, index) => (
            <article
              key={item.key}
              ref={(node) => {
                panelRefs.current[index] = node;
              }}
              role="listitem"
              data-category={item.highlight.category ?? item.highlight.name}
              className={cn(styles.panel, {
                [styles.panelActive]: activePanelIndex === index,
              })}
            >
              <Link
                href={item.highlight.cta?.href ?? MENU_CTA_HREF}
                className={styles.panelLink}
                aria-label={`Explore ${item.highlight.name}`}
              >
                <span className={styles.srOnly}>Open {item.highlight.name} menu</span>
              </Link>
              <div className={styles.media}>
                {item.highlight.imageSrc ? (
                  <img
                    src={item.highlight.imageSrc}
                    alt={item.highlight.imageAlt ?? item.highlight.name}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </div>
              <div className={styles.caption}>
                <div className={styles.capTitle}>{item.highlight.name}</div>
                <div className={styles.capDesc}>{item.highlight.description}</div>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.srOnly}>
          Drag, trackpad, or scroll to browse categories. The carousel loops infinitely.
        </p>
        <div className={styles.progressWrap} aria-hidden="true">
          <div className={styles.progress}>
            <div className={styles.progressRail} ref={progressRailRef} />
            <span
              ref={progressKnobRef}
              className={styles.progressKnob}
              role="slider"
              aria-label="Menu highlights progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={desktopProgressPercent}
              aria-valuetext={desktopAriaValueText}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMenuHighlights({ highlights }: MenuCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const mobileProgressPercent = Math.round(Math.max(0, Math.min(1, progress)) * 100);
  const mobileAriaValueText = `Slide ${activeIndex + 1} of ${highlights.length}`;

  const updateViewport = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    panelRefs.current.forEach((panel, index) => {
      if (!panel) {
        return;
      }
      const rect = panel.getBoundingClientRect();
      const distance = Math.abs(center - (rect.left + rect.width / 2));
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActiveIndex(best);
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const ratio = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
    setProgress(ratio);
  }, []);

  const requestUpdate = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      updateViewport();
    });
  }, [updateViewport]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    track.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    requestUpdate();
    return () => {
      track.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [requestUpdate]);

  const scrollPanel = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      if (typeof window === "undefined") {
        return;
      }
      const track = trackRef.current;
      const firstPanel = panelRefs.current[0];
      if (!track || !firstPanel) {
        return;
      }
      const styles = window.getComputedStyle(track);
      const gap = Number(styles.columnGap?.replace("px", "") ?? styles.gap?.replace("px", "") ?? 0);
      const step = firstPanel.offsetWidth + gap;
      const target = Math.max(0, Math.min(highlights.length - 1, index));
      track.scrollTo({ left: target * step, behavior });
    },
    [highlights.length],
  );

  const scrollByPanel = useCallback(
    (direction: number) => {
      scrollPanel(activeIndex + direction);
    },
    [activeIndex, scrollPanel],
  );

  return (
    <div className={cn(styles.mobileVariant, styles.mobileSlide)}>
      <header className={styles.mobileHero}>
        <TitleStack lineClasses={[styles.mobileLine1, styles.mobileLine2]} />
        <p className={styles.subtext}>{MOBILE_SUBTEXT}</p>
      </header>

      <div className={styles.quickJumps} aria-label="Quick jump to menu categories">
        <span className={styles.jumpLabel}>Jump to</span>
        <div className={styles.jumpTrack} role="group" aria-label="Menu categories">
          {highlights.map((item, index) => {
            const categoryKey = item.category ?? item.name;
            const mobileOverride = MOBILE_VARIANT_COPY[categoryKey];
            const pillLabel = mobileOverride?.jumpLabel ?? item.name;
            return (
              <button
                key={`${item.name}-${index}`}
                type="button"
                onClick={() => scrollPanel(index)}
                className={cn(styles.jumpPill, { [styles.jumpPillActive]: activeIndex === index })}
                data-jump={categoryKey}
              >
                {pillLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.carousel}>
        <div className={styles.trackWrap}>
          <div
            ref={trackRef}
            role="list"
            aria-label="Menu categories carousel"
            className={styles.mobileTrack}
            data-scroll-x
          >
          {highlights.map((item, index) => {
            const categoryKey = item.category ?? item.name;
            const override = MOBILE_VARIANT_COPY[categoryKey];
            const panelImageSrc = override?.imageSrc ?? item.imageSrc;
            const panelDescription = override?.description ?? item.description;
            return (
              <article
                key={`${item.name}-${index}`}
                ref={(node) => {
                  panelRefs.current[index] = node;
                }}
                role="listitem"
                className={cn(styles.mobilePanel, {
                  [styles.panelActive]: activeIndex === index,
                })}
                data-category={categoryKey}
              >
                <Link
                  href={item.cta?.href ?? MENU_CTA_HREF}
                  className={styles.panelLink}
                  aria-label={`Explore ${item.name}`}
                >
                  <span className={styles.srOnly}>Open {item.name} menu</span>
                </Link>
                <div className={styles.media}>
                  {panelImageSrc ? (
                    <img
                      src={panelImageSrc}
                      alt={item.imageAlt ?? item.name}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                </div>
                <div className={styles.caption}>
                  <div className={styles.capTitle}>{item.name}</div>
                  <div className={styles.capDesc}>{panelDescription}</div>
                </div>
              </article>
            );
          })}
          </div>
          <div className={styles.navBtns} aria-hidden="true">
            <button type="button" className={styles.navBtn} onClick={() => scrollByPanel(-1)} aria-label="Scroll to previous category">
              ←
            </button>
            <button type="button" className={styles.navBtn} onClick={() => scrollByPanel(1)} aria-label="Scroll to next category">
              →
            </button>
          </div>
        </div>
        <div className={styles.progressWrap} aria-hidden="true">
          <div className={styles.progress}>
            <div className={styles.progressRail} />
            <span
              className={styles.progressKnob}
              style={{ left: `${progress * 100}%` }}
              role="slider"
              aria-label="Menu highlights progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={mobileProgressPercent}
              aria-valuetext={mobileAriaValueText}
            />
          </div>
        </div>
        <p className={styles.hint} aria-hidden="true">
          Swipe
        </p>
      </div>

      <p className={styles.srOnly}>
        Swipe through menu categories or use the previous and next buttons. The centered card is full color.
      </p>

      <ExploreCta className={styles.mobileCta} label={MENU_CTA_LABEL_MOBILE} />
    </div>
  );
}

export default function MenuCarousel({ highlights }: MenuCarouselProps) {
  const variant = useViewportVariant();

  if (!highlights.length) {
    return null;
  }

  return (
    <section className={styles.slideRoot} aria-label="Menu highlights">
      {variant === "desktop" ? (
        <DesktopMenuHighlights highlights={highlights} />
      ) : (
        <MobileMenuHighlights highlights={highlights} />
      )}
    </section>
  );
}
