'use client';
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent, WheelEvent } from "react";

import type { HomeSlide02, HomeSlide02Reel, HomeSlide02Social } from "@/content/home.mock";
import ReelCard from "./ReelCard";

const FOOTPRINT_SRC = "/assets/legacy/slide-02/pattepoulet.png";

const DESKTOP_FOOTPRINTS = [
  { id: "footprint-0", left: "-4%", top: "64%", rotate: "86deg" },
  { id: "footprint-1", left: "2%", top: "40%", rotate: "94deg" },
  { id: "footprint-2", left: "8%", top: "70%", rotate: "88deg" },
  { id: "footprint-3", left: "14%", top: "42%", rotate: "96deg" },
  { id: "footprint-4", left: "20%", top: "74%", rotate: "90deg" },
  { id: "footprint-5", left: "26%", top: "43%", rotate: "100deg" },
  { id: "footprint-6", left: "32%", top: "72%", rotate: "92deg" },
  { id: "footprint-7", left: "38%", top: "44%", rotate: "104deg" },
  { id: "footprint-8", left: "44%", top: "70%", rotate: "94deg" },
  { id: "footprint-9", left: "50%", top: "41%", rotate: "106deg" },
  { id: "footprint-10", left: "56%", top: "74%", rotate: "96deg" },
  { id: "footprint-11", left: "62%", top: "39%", rotate: "108deg" },
  { id: "footprint-12", left: "68%", top: "68%", rotate: "98deg" },
  { id: "footprint-13", left: "74%", top: "40%", rotate: "110deg" },
  { id: "footprint-14", left: "80%", top: "68%", rotate: "100deg" },
  { id: "footprint-15", left: "86%", top: "39%", rotate: "112deg" },
  { id: "footprint-16", left: "92%", top: "64%", rotate: "102deg" },
  { id: "footprint-17", left: "98%", top: "44%", rotate: "114deg" },
  { id: "footprint-18", left: "104%", top: "64%", rotate: "108deg" },
];

type FootprintStep = (typeof DESKTOP_FOOTPRINTS)[number];

const MOBILE_FOOTPRINTS: readonly FootprintStep[] = [
  { id: "footprint-0", left: "-4%", top: "78%", rotate: "86deg" },
  { id: "footprint-1", left: "2%", top: "26%", rotate: "94deg" },
  { id: "footprint-2", left: "8%", top: "80%", rotate: "88deg" },
  { id: "footprint-3", left: "14%", top: "28%", rotate: "96deg" },
  { id: "footprint-4", left: "20%", top: "82%", rotate: "90deg" },
  { id: "footprint-5", left: "26%", top: "28%", rotate: "100deg" },
  { id: "footprint-6", left: "32%", top: "80%", rotate: "92deg" },
  { id: "footprint-7", left: "38%", top: "28%", rotate: "104deg" },
  { id: "footprint-8", left: "44%", top: "80%", rotate: "94deg" },
  { id: "footprint-9", left: "50%", top: "26%", rotate: "106deg" },
  { id: "footprint-10", left: "56%", top: "82%", rotate: "96deg" },
  { id: "footprint-11", left: "62%", top: "26%", rotate: "108deg" },
  { id: "footprint-12", left: "68%", top: "78%", rotate: "98deg" },
  { id: "footprint-13", left: "74%", top: "26%", rotate: "110deg" },
  { id: "footprint-14", left: "80%", top: "78%", rotate: "100deg" },
  { id: "footprint-15", left: "86%", top: "26%", rotate: "112deg" },
  { id: "footprint-16", left: "92%", top: "74%", rotate: "102deg" },
  { id: "footprint-17", left: "98%", top: "30%", rotate: "114deg" },
  { id: "footprint-18", left: "104%", top: "74%", rotate: "108deg" },
];

const FOOTPRINT_BREAKPOINT = 1023;
const FOOTPRINT_MOBILE_QUERY = `(max-width: ${FOOTPRINT_BREAKPOINT}px)`;

const FOOTPRINT_MOTION_CONFIG = {
  desktop: {
    trailLength: 6,
    speed: 1.25,
    startTopRatio: 0.88,
    highlight: {
      baseOpacity: 0.92,
      opacitySlope: 0.22,
      activeScale: 1.1,
      restScale: 1.02,
      glow: 0.85,
    },
    trail: {
      baseOpacity: 0.1,
      opacityRange: 0.16,
      glowScale: 0.38,
    },
  },
  mobile: {
    trailLength: 7,
    speed: 1.05,
    startTopRatio: 0.94,
    highlight: {
      baseOpacity: 0.98,
      opacitySlope: 0.18,
      activeScale: 1.18,
      restScale: 1.06,
      glow: 0.9,
    },
    trail: {
      baseOpacity: 0.12,
      opacityRange: 0.22,
      glowScale: 0.42,
    },
  },
} as const;

const CARD_STACK_CLASSES = [
  "motion-safe:md:-translate-x-4 motion-safe:md:-translate-y-4 motion-safe:md:-rotate-2 md:z-50 motion-safe:lg:-translate-x-10 motion-safe:lg:-translate-y-12 motion-safe:lg:-rotate-5 lg:z-50",
  "motion-safe:md:-translate-x-2 motion-safe:md:-translate-y-2 motion-safe:md:-rotate-1 md:z-40 motion-safe:lg:-translate-x-6 motion-safe:lg:-translate-y-7 motion-safe:lg:-rotate-3 lg:z-40",
  "motion-safe:md:translate-x-1 motion-safe:md:translate-y-1 motion-safe:md:rotate-1 md:z-30 motion-safe:lg:translate-x-3 motion-safe:lg:translate-y-3 motion-safe:lg:rotate-1 lg:z-30",
  "motion-safe:md:translate-x-4 motion-safe:md:translate-y-5 motion-safe:md:rotate-2 md:z-20 motion-safe:lg:translate-x-8 motion-safe:lg:translate-y-10 motion-safe:lg:rotate-2 lg:z-20",
] as const;

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

const X_ICON_SRC = "/assets/legacy/slide-02/x.png";

const renderSocialIcon = (social: HomeSlide02Social) => {
  switch (social.iconName) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          role="presentation"
        >
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16.6" cy="7.4" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          role="presentation"
        >
          <path
            d="M14 9h3V6h-3c-2 0-3 1-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "x":
    default:
      return (
        <img
          className="social-icon"
          src={social.iconSrc ?? X_ICON_SRC}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      );
  }
};

const PREFERS_REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const usePrefersReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia(PREFERS_REDUCED_MOTION_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const mediaQuery = window.matchMedia(PREFERS_REDUCED_MOTION_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return prefersReducedMotion;
};

type ReelsSectionProps = {
  data: HomeSlide02;
};

export default function ReelsSection({ data }: ReelsSectionProps) {
  const headline = data.headline ?? "";
  const socials = data.socials ?? [];
  const swipeHint = data.swipeHint;
  const reels = useMemo(() => data.items ?? [], [data.items]);
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      return undefined;
    }
    const invalidItems = reels.filter((reel) => {
      if (!reel || !reel.id) {
        return true;
      }
      if (!reel.media?.poster?.src) {
        return true;
      }
      if (!reel.title && !reel.caption) {
        return true;
      }
      return false;
    });
    if (invalidItems.length) {
      console.warn(
        "[HomeReels] slide 02 items missing required props",
        invalidItems.map((item) => item?.id ?? "(missing id)"),
      );
    }
    return undefined;
  }, [reels]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const manualPausedReels = useRef<Set<string>>(new Set());
  const [playingStates, setPlayingStates] = useState<Record<string, boolean>>({});
  const [activeFootprints, setActiveFootprints] = useState<readonly FootprintStep[]>(DESKTOP_FOOTPRINTS);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hoverAutoplay, setHoverAutoplay] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const setManualPaused = useCallback((id: string, paused: boolean) => {
    if (paused) {
      manualPausedReels.current.add(id);
    } else {
      manualPausedReels.current.delete(id);
    }
  }, []);

  const setPlayingState = useCallback((id: string, playing: boolean) => {
    setPlayingStates((prev) => {
      if (prev[id] === playing) {
        return prev;
      }
      if (playing) {
        return { ...prev, [id]: true };
      }
      const rest = { ...prev };
      delete rest[id];
      return rest;
    });
  }, []);

  const setVideoRef = useCallback(
    (id: string) => (node: HTMLVideoElement | null) => {
      videoRefs.current[id] = node;
    },
    [],
  );

  const stopVideo = useCallback((id: string, options?: { resetTime?: boolean }) => {
    const video = videoRefs.current[id];
    if (video) {
      try {
        video.pause();
        if (options?.resetTime ?? true) {
          video.currentTime = 0;
        }
      } catch {
        // DOM errors are ignored
      }
    }
    setPlayingState(id, false);
  }, [setPlayingState]);

  const stopAllVideos = useCallback(() => {
    Object.keys(videoRefs.current).forEach((id) => stopVideo(id));
    setPlayingStates({});
  }, [setPlayingStates, stopVideo]);

  const startVideo = useCallback(
    (reel: HomeSlide02Reel) => {
      if (playingStates[reel.id]) {
        return;
      }
      const video = videoRefs.current[reel.id];
      if (!video) {
        return;
      }
      try {
        if (video.currentTime === video.duration) {
          video.currentTime = 0;
        }
      } catch {
        // ignore
      }
      const promise = video.play();
      setPlayingState(reel.id, true);
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => stopVideo(reel.id));
      }
    },
    [playingStates, setPlayingState, stopVideo],
  );

  const handleToggle = useCallback(
    (reel: HomeSlide02Reel) => {
      const isPlaying = Boolean(playingStates[reel.id]);
      if (isPlaying) {
        setManualPaused(reel.id, true);
        stopVideo(reel.id, { resetTime: false });
        return;
      }
      setManualPaused(reel.id, false);
      startVideo(reel);
    },
    [playingStates, setManualPaused, startVideo, stopVideo],
  );

  const handleCardClick = useCallback(
    (reel: HomeSlide02Reel, index: number) => (event: MouseEvent<HTMLElement>) => {
      event.stopPropagation();
      handleToggle(reel);
      setActiveIndex(index);
    },
    [handleToggle, setActiveIndex],
  );

  const handleCardKeyDown = useCallback(
    (reel: HomeSlide02Reel, index: number) => (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }
      event.preventDefault();
      handleToggle(reel);
      setActiveIndex(index);
    },
    [handleToggle, setActiveIndex],
  );

  const handleVideoEnd = useCallback(
    (reel: HomeSlide02Reel) => {
      setManualPaused(reel.id, false);
      stopVideo(reel.id);
    },
    [setManualPaused, stopVideo],
  );

  const handleHoverStart = useCallback(
    (reel: HomeSlide02Reel) => {
      if (!hoverAutoplay) {
        return;
      }
      if (manualPausedReels.current.has(reel.id)) {
        return;
      }
      startVideo(reel);
    },
    [hoverAutoplay, startVideo],
  );

  const updateActiveIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || !reels.length) {
      return;
    }
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-reel-id]"));
    if (!cards.length) {
      return;
    }
    let bestIndex = 0;
    let bestDistance = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const distance = Math.abs(cardCenter - trackCenter);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });
    setActiveIndex(bestIndex);
  }, [reels.length]);

  const scrollToReel = useCallback(
    (index: number) => {
      const reel = reels[index];
      if (!reel) {
        return;
      }
      const track = trackRef.current;
      if (!track) {
        setActiveIndex(index);
        return;
      }
      const target = track.querySelector<HTMLElement>(`[data-reel-id="${reel.id}"]`);
      if (!target) {
        setActiveIndex(index);
        return;
      }

      const centerOffset = (track.clientWidth - target.clientWidth) / 2;
      const scrollTarget = Math.max(0, target.offsetLeft - centerOffset);
      track.scrollTo({ left: scrollTarget, behavior: prefersReducedMotion ? "auto" : "smooth" });
      setActiveIndex(index);
    },
    [prefersReducedMotion, reels],
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const hoverMedia = window.matchMedia("(hover: hover)");
    const pointerMedia = window.matchMedia("(pointer: fine)");

    const updateHoverAutoplay = () => {
      setHoverAutoplay(hoverMedia.matches && pointerMedia.matches && !prefersReducedMotion);
    };
    updateHoverAutoplay();

    const addChangeListener = (media: MediaQueryList) => {
      if (typeof media.addEventListener === "function") {
        media.addEventListener("change", updateHoverAutoplay);
        return () => media.removeEventListener("change", updateHoverAutoplay);
      }
      media.addListener(updateHoverAutoplay);
      return () => media.removeListener(updateHoverAutoplay);
    };

    const cleanupHover = addChangeListener(hoverMedia);
    const cleanupPointer = addChangeListener(pointerMedia);

    return () => {
      cleanupHover();
      cleanupPointer();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      stopAllVideos();
    };
  }, [stopAllVideos]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }
    const section = sectionRef.current;
    if (!section) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (!isVisible) {
          stopAllVideos();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
    };
  }, [stopAllVideos]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }
    const handleVisibility = () => {
      if (document.hidden) {
        stopAllVideos();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [stopAllVideos]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }
    const section = sectionRef.current;
    if (!section) {
      return undefined;
    }
    const mql = window.matchMedia(FOOTPRINT_MOBILE_QUERY);
    const syncFootprints = () => {
      const next = mql.matches ? MOBILE_FOOTPRINTS : DESKTOP_FOOTPRINTS;
      setActiveFootprints((prev) => (prev === next ? prev : next));
    };
    syncFootprints();
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", syncFootprints);
      return () => mql.removeEventListener("change", syncFootprints);
    }
    mql.addListener(syncFootprints);
    return () => mql.removeListener(syncFootprints);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }
    if (typeof window === "undefined") {
      return undefined;
    }
    const title = titleRef.current;
    if (!title) {
      return undefined;
    }
    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    if (!pointerFine) {
      return undefined;
    }
    const raw = title.textContent ?? "";
    if (!raw.trim().length) {
      return undefined;
    }
    title.dataset.splitLetters = "1";
    title.innerHTML = "";
    const fragment = document.createDocumentFragment();
    const letters: HTMLSpanElement[] = [];
    for (const char of raw) {
      const span = document.createElement("span");
      span.className = "wn-letter";
      span.textContent = char === " " ? "\u00A0" : char;
      fragment.appendChild(span);
      letters.push(span);
    }
    title.appendChild(fragment);

    const state = new Array(letters.length).fill(0).map(() => ({ s: 1, dy: 0, rot: 0, z: 0 }));
    const target = new Array(letters.length).fill(0).map(() => ({ s: 1, dy: 0, rot: 0, z: 0 }));
    let hoverIdx = -1;
    let rafId: number | null = null;
    let inside = false;

    const computeTargets = (idx: number) => {
      const baseMaxBoost = 0.6;
      const falloff = 0.92;
      const maxTilt = 3.0;
      const rect = title.getBoundingClientRect();
      const headroom = Math.max(0, rect.top);
      const safety = Math.max(0, Math.min(1, headroom / 90));
      const maxBoost = baseMaxBoost * safety;
      for (let j = 0; j < letters.length; j += 1) {
        const d = idx < 0 ? Infinity : Math.abs(j - idx);
        const boost = idx < 0 ? 0 : maxBoost * Math.exp(-d * falloff);
        const s = 1 + boost;
        const dy = idx < 0 ? 0 : 3 * Math.exp(-d * 1.08) * (boost / Math.max(0.0001, maxBoost));
        const rot = idx < 0 ? 0 : (j < idx ? -1 : 1) * maxTilt * Math.exp(-d * 0.85) * (j === idx ? 0 : 1);
        const z = 50 - (idx < 0 ? 0 : d);
        target[j].s = s;
        target[j].dy = dy;
        target[j].rot = rot;
        target[j].z = z;
      }
    };

    const animate = () => {
      let moving = false;
      const smoothing = 0.22;
      for (let j = 0; j < letters.length; j += 1) {
        const current = state[j];
        const goal = target[j];
        current.s += (goal.s - current.s) * smoothing;
        current.dy += (goal.dy - current.dy) * smoothing;
        current.rot += (goal.rot - current.rot) * smoothing;
        current.z += (goal.z - current.z) * smoothing;

        const letter = letters[j];
        letter.style.setProperty("--scale", current.s.toFixed(3));
        letter.style.setProperty("--dy", `${current.dy.toFixed(2)}px`);
        letter.style.setProperty("--rot", `${current.rot.toFixed(2)}deg`);
        letter.style.setProperty("--z", current.z.toFixed(0));

        if (
          Math.abs(goal.s - current.s) > 0.002 ||
          Math.abs(goal.dy - current.dy) > 0.02 ||
          Math.abs(goal.rot - current.rot) > 0.02
        ) {
          moving = true;
        }
      }
      if (moving || inside) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const ensureAnim = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const nearestIndexFromClientX = (clientX: number) => {
      let best = -1;
      let bestDist = Infinity;
      for (let j = 0; j < letters.length; j += 1) {
        const rect = letters[j].getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(clientX - center);
        if (dist < bestDist) {
          bestDist = dist;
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
      hoverIdx = idx;
      computeTargets(hoverIdx);
      ensureAnim();
    };

    const handlePointerLeave = () => {
      inside = false;
      hoverIdx = -1;
      computeTargets(-1);
      ensureAnim();
    };

    title.addEventListener("pointerenter", handlePointerEnter);
    title.addEventListener("pointermove", handlePointerMove);
    title.addEventListener("pointerleave", handlePointerLeave);
    computeTargets(-1);
    ensureAnim();

    return () => {
      title.removeEventListener("pointerenter", handlePointerEnter);
      title.removeEventListener("pointermove", handlePointerMove);
      title.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      title.dataset.splitLetters = "";
    };
  }, [headline, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }
    if (typeof window === "undefined") {
      return undefined;
    }
    const section = sectionRef.current;
    if (!section) {
      return undefined;
    }
    const steps = Array.from(section.querySelectorAll<HTMLElement>("#footprintsPath .footprint"));
    if (!steps.length) {
      return undefined;
    }
    steps.forEach((step) => {
      if (!step.dataset.baseTransform) {
        step.dataset.baseTransform = step.style.transform || "";
      }
    });

    const isMobileLayout = activeFootprints === MOBILE_FOOTPRINTS;
    const config = isMobileLayout ? FOOTPRINT_MOTION_CONFIG.mobile : FOOTPRINT_MOTION_CONFIG.desktop;
    window.__footprintsConfig = { startTopRatio: config.startTopRatio, speed: config.speed };

    const applyProgress = (progress: number) => {
      const maxIndex = steps.length - 1;
      const t = progress * maxIndex;
      const activeIndex = Math.min(maxIndex, Math.floor(t));

      steps.forEach((step, index) => {
        const prevState = step.dataset.pfState ?? "off";
        const dist = t - index;
        let nextState = "off";
        let opacity = 0;
        let scale = 1;
        let glow = 0;

        if (dist >= 0 && dist < 0.65) {
          nextState = "on";
          opacity = config.highlight.baseOpacity - dist * config.highlight.opacitySlope;
          scale = index === activeIndex ? config.highlight.activeScale : config.highlight.restScale;
          glow = config.highlight.glow;
        } else if (dist >= 0.65 && dist < config.trailLength) {
          nextState = "trail";
          const k = 1 - (dist - 0.65) / (config.trailLength - 0.65);
          opacity = config.trail.baseOpacity + k * config.trail.opacityRange;
          glow = config.trail.glowScale * k;
        }

        if (nextState !== prevState) {
          step.classList.remove("is-on", "is-trail", "is-off");
          step.classList.add(nextState === "on" ? "is-on" : nextState === "trail" ? "is-trail" : "is-off");
          step.dataset.pfState = nextState;
        }
        step.style.opacity = String(clamp(opacity));
        step.style.setProperty("--footprint-scale", String(scale));
        step.style.setProperty("--glow", String(clamp(glow)));
        if (!step.dataset.rotFixed) {
          const match = (step.style.transform || step.dataset.baseTransform || "").match(/rotate\(([-0-9.]+)deg\)/);
          if (match) {
            step.style.setProperty("--footprint-rotation", `${match[1]}deg`);
          }
          step.dataset.rotFixed = "1";
        }
      });
    };

    const updateProgress = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const startTop = vh * config.startTopRatio;
      const endTop = vh - rect.height;
      const total = startTop - endTop || 1;
      const raw = (startTop - rect.top) / total;
      const progress = clamp(raw * config.speed);
      applyProgress(progress);
    };

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          updateProgress();
        });
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((entry) => entry.isIntersecting);
        if (anyVisible) {
          window.addEventListener("scroll", handleScroll, { passive: true });
          window.addEventListener("resize", handleScroll);
          handleScroll();
        } else {
          window.removeEventListener("scroll", handleScroll);
          window.removeEventListener("resize", handleScroll);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(section);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [activeFootprints, prefersReducedMotion]);

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      updateActiveIndex();
    });
    return () => {
      cancelAnimationFrame(handle);
    };
  }, [reels.length, updateActiveIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof window === "undefined") {
      return undefined;
    }

    let ticking = false;
    const handleTrackScroll = () => {
      if (ticking) {
        return;
      }
      ticking = true;
      requestAnimationFrame(() => {
        updateActiveIndex();
        ticking = false;
      });
    };

    track.addEventListener("scroll", handleTrackScroll, { passive: true });
    window.addEventListener("resize", handleTrackScroll);
    handleTrackScroll();

    return () => {
      track.removeEventListener("scroll", handleTrackScroll);
      window.removeEventListener("resize", handleTrackScroll);
    };
  }, [updateActiveIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return undefined;
    }

    const handleWheel = (event: WheelEvent) => {
      if (track.scrollWidth <= track.clientWidth + 2) {
        return;
      }
      const delta = event.deltaY || event.deltaX;
      if (!delta) {
        return;
      }
      event.preventDefault();
      track.scrollLeft += delta;
    };

    track.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", handleWheel);
    };
  }, [reels.length]);

  if (!reels.length) {
    return null;
  }

  return (
    <section
      id="home-slide-02"
      aria-labelledby="slide-02-title"
      className="whats-new scene"
      ref={sectionRef}
    >
      <div
        className="bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-[110px] lg:h-[160px] bg-gradient-to-t from-[#05070d] via-[#05070d]/70 to-transparent opacity-90"
        aria-hidden="true"
      />
      <div className="container whats-new-inner">
        <div className="whats-new-header">
          <div className="footprints-layer" aria-hidden="true">
            <div className="footprints-path" id="footprintsPath">
              {activeFootprints.map((footprint, index) => (
                <div
                  key={footprint.id}
                  className="footprint"
                  data-step={index}
                  style={{ left: footprint.left, top: footprint.top, transform: `rotate(${footprint.rotate})` }}
                >
                  <img src={FOOTPRINT_SRC} alt="" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
          <h2 id="slide-02-title" ref={titleRef} className="whats-new-title">
            {headline}
          </h2>
        </div>
        <div className="social-row" aria-label="Social links">
          {socials.map((social) => {
            const accentStyle: CSSProperties = {
              color: social.accent === "hot" ? "#f40012" : "#7dc3b8",
              "--halo-color": social.accent === "hot" ? "rgba(244, 0, 18, 0.35)" : "rgba(125, 195, 184, 0.35)",
              "--glow-color": social.accent === "hot" ? "rgba(244, 0, 18, 0.2)" : "rgba(125, 195, 184, 0.2)",
            } as CSSProperties;
            const commonProps = {
              className: `social-btn ${social.accent === "hot" ? "social-btn--hot" : ""}`,
              style: accentStyle,
              "aria-label": social.label,
            };
            const icon = renderSocialIcon(social);
            if (social.href) {
              return (
                <a
                  key={social.label}
                  {...commonProps}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {icon}
                </a>
              );
            }
            return (
              <button key={social.label} type="button" {...commonProps}>
                {icon}
              </button>
            );
          })}
        </div>

        {reels.length > 1 && (
          <div className="social-row-connector" aria-label="Focus a reel">
            {reels.map((reel, index) => {
              const isActive = index === activeIndex;
              const reelLabel = (reel.title ?? reel.caption ?? "Party Fowl reel").trim();
              return (
                <button
                  key={`reel-control-${reel.id}`}
                  type="button"
                  aria-label={`Focus reel ${index + 1}: ${reelLabel}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`social-row-connector__dot ${isActive ? "social-row-connector__dot--active" : ""}`}
                  onClick={() => scrollToReel(index)}
                />
              );
            })}
          </div>
        )}

        <div className="carousel">
          <div className="whats-new-media">
            <div className="carousel-track pf-reels" ref={trackRef}>
              {reels.map((reel, index) => {
                const isPlaying = Boolean(playingStates[reel.id]);
                const transformClass = CARD_STACK_CLASSES[index % CARD_STACK_CLASSES.length];
                return (
                  <ReelCard
                    key={reel.id}
                    reel={reel}
                    transformClass={transformClass}
                    isPlaying={isPlaying}
                    onCardClick={handleCardClick(reel, index)}
                    onCardKeyDown={handleCardKeyDown(reel, index)}
                    onToggle={handleToggle}
                    onPointerEnter={handleHoverStart}
                    setVideoRef={setVideoRef}
                    onVideoEnd={handleVideoEnd}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {swipeHint && (
          <p className="swipe-hint slide-02-swipe-hint lg:hidden">{swipeHint}</p>
        )}
      </div>
    </section>
  );
}
