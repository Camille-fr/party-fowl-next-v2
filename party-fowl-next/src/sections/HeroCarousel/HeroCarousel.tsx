'use client';

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { HomeHeroSlide } from "@/content/home.mock";

import "./HeroCarousel.module.css";

const FALLBACK_SLIDE: HomeHeroSlide = {
  id: "home-01-above-fold",
  headlineLines: ["NASHVILLE HOT CHICKEN.", "BOOZY SLUSHIES.", "ZERO CHILL."],
  subcopyLines: [
    "Known for its legendary Nashville hot chicken and late-night party energy.",
    "Party Fowl is where groups come to eat, drink, and push their limits together.",
  ],
  media: {
    type: "video",
    src: "/assets/legacy/slide-01/herov2.mp4",
    poster: "/assets/legacy/slide-01/background.png",
    alt: "Atmospheric coop interior with the hero video playing",
  },
};

const HERO_LINE_CLASSES = ["hero-line-ashwood", "hero-line-extrabold", "hero-line-cheap"];

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const isDebugMode = () =>
  process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_SLIDE1_DEBUG === "true";

type HeroCarouselProps = {
  slides: HomeHeroSlide[];
};

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const slide = slides?.[0] ?? FALLBACK_SLIDE;
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const mediaWrapperRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const debugMode = isDebugMode();

  const heroLines =
    (slide.headlineLines && slide.headlineLines.length ? slide.headlineLines : FALLBACK_SLIDE.headlineLines) ?? [];
  const heroLabel = heroLines.join(" ");
  const heroLinesKey = heroLines.join("|");
  const subcopyLines =
    (slide.subcopyLines && slide.subcopyLines.length ? slide.subcopyLines : FALLBACK_SLIDE.subcopyLines) ?? [];
  const heroMedia = slide.media ?? FALLBACK_SLIDE.media;

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    if (motionQuery.matches || !pointerQuery.matches || !desktopQuery.matches) {
      return;
    }

    const titleEl = heroTitleRef.current;
    if (!titleEl) {
      return;
    }

    const splitLineLetters = (line: HTMLElement): HTMLElement[] => {
      if (line.dataset.splitLetters === "1") {
        return Array.from(line.querySelectorAll<HTMLElement>(".hero-letter"));
      }
      const text = line.textContent || "";
      line.textContent = "";
      const fragment = document.createDocumentFragment();
      const letters: HTMLElement[] = [];
      for (const char of text) {
        const span = document.createElement("span");
        span.className = "hero-letter inline-block";
        span.textContent = char === " " ? " " : char;
        fragment.appendChild(span);
        letters.push(span);
      }
      if (!letters.length) {
        return [];
      }
      line.appendChild(fragment);
      line.dataset.splitLetters = "1";
      return letters;
    };

    const lines = Array.from(titleEl.querySelectorAll<HTMLElement>(".hero-line"));
    const cleanups: Array<() => void> = [];

    for (const line of lines) {
      const letters = splitLineLetters(line);
      if (!letters.length) {
        continue;
      }

      let rafId = 0;
      let pendingIdx = -1;

      const computeTargets = (idx: number) => {
        const baseMaxBoost = 0.44;
        const falloff = 0.94;
        const maxTilt = 2.4;
        const rect = line.getBoundingClientRect();
        const headroom = Math.max(0, rect.top);
        const safety = Math.max(0.86, Math.min(1, headroom / 90));
        const maxBoost = baseMaxBoost * safety;

        for (let j = 0; j < letters.length; j += 1) {
          const distance = idx < 0 ? Infinity : Math.abs(j - idx);
          const boost = idx < 0 ? 0 : maxBoost * Math.exp(-distance * falloff);
          const scale = 1 + boost;
          const dy =
            idx < 0 ? 0 : 2.1 * Math.exp(-distance * 1.08) * (boost / Math.max(0.0001, maxBoost));
          const rot =
            idx < 0
              ? 0
              : (j < idx ? -1 : 1) *
                maxTilt *
                Math.exp(-distance * 0.85) *
                (j === idx ? 0 : 1);
          const zIndex = 50 - (idx < 0 ? 0 : distance);

          letters[j].style.setProperty("--scale", scale.toFixed(3));
          letters[j].style.setProperty("--dy", `${dy.toFixed(2)}px`);
          letters[j].style.setProperty("--rot", `${rot.toFixed(2)}deg`);
          letters[j].style.setProperty("--z", `${Math.max(0, Math.floor(zIndex))}`);
        }
      };

      const scheduleUpdate = (targetIdx: number) => {
        pendingIdx = targetIdx;
        if (rafId) {
          return;
        }
        rafId = requestAnimationFrame(() => {
          computeTargets(pendingIdx);
          rafId = 0;
        });
      };

      const nearestIndexFromClientX = (clientX: number) => {
        let best = -1;
        let bestDist = Infinity;
        for (let j = 0; j < letters.length; j += 1) {
          const rect = letters[j].getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const dist = Math.abs(clientX - cx);
          if (dist < bestDist) {
            bestDist = dist;
            best = j;
          }
        }
        return best;
      };

      const pointerMove = (event: PointerEvent) => {
        scheduleUpdate(nearestIndexFromClientX(event.clientX));
      };

      const pointerEnter = (event: PointerEvent) => {
        scheduleUpdate(nearestIndexFromClientX(event.clientX));
      };

      const pointerLeave = () => {
        scheduleUpdate(-1);
      };

      line.addEventListener("pointerenter", pointerEnter);
      line.addEventListener("pointermove", pointerMove);
      line.addEventListener("pointerleave", pointerLeave);

      cleanups.push(() => line.removeEventListener("pointerenter", pointerEnter));
      cleanups.push(() => line.removeEventListener("pointermove", pointerMove));
      cleanups.push(() => line.removeEventListener("pointerleave", pointerLeave));
      cleanups.push(() => {
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
      });

      computeTargets(-1);
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [heroLinesKey]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotionPreference = (event?: MediaQueryListEvent) => {
      const prefersReduce = event ? event.matches : mediaQuery.matches;
      if (!videoRef.current) {
        return;
      }
      if (prefersReduce) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {
          /* ignore autoplay block */
        });
      }
    };

    applyMotionPreference();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", applyMotionPreference);
      return () => mediaQuery.removeEventListener("change", applyMotionPreference);
    }
    mediaQuery.addListener(applyMotionPreference);
    return () => mediaQuery.removeListener(applyMotionPreference);
  }, []);

  useEffect(() => {
    if (!debugMode || typeof window === "undefined") {
      return;
    }

    const logBounds = () => {
      const mediaRect = mediaWrapperRef.current?.getBoundingClientRect();
      const stageRect = heroStageRef.current?.getBoundingClientRect();
      const dividerRect = dividerRef.current?.getBoundingClientRect();
      console.groupCollapsed("[HeroCarousel] Layout bounds");
      console.log("Media:", mediaRect);
      console.log("Stage:", stageRect);
      console.log("Divider:", dividerRect);
      console.groupEnd();
    };

    logBounds();
    window.addEventListener("resize", logBounds);
    return () => window.removeEventListener("resize", logBounds);
  }, [debugMode]);

const buildHeroLineElements = (prefix: string) =>
  heroLines.map((line, lineIndex) => {
    const lineClass =
      HERO_LINE_CLASSES[lineIndex] ?? HERO_LINE_CLASSES[HERO_LINE_CLASSES.length - 1];
    return (
      <span key={`${prefix}-slide-line-${lineIndex}`} className={cn("hero-line", lineClass)}>
        {line}
      </span>
    );
  });

const heroLineElementsDesktop = buildHeroLineElements("desktop");
const heroLineElementsMobile = buildHeroLineElements("mobile");

const desktopKicker = (() => {
  if (!subcopyLines.length) {
    return null;
  }
  const [firstLine, ...restLines] = subcopyLines;
  return (
    <>
      {firstLine}
      {restLines.length ? (
        <>
          <br />
          {restLines.join(" ")}
        </>
      ) : null}
    </>
  );
})();

const mobileKicker = subcopyLines.length ? subcopyLines.join(" ") : "";

  return (
    <section ref={heroStageRef} className="scene hero" aria-label="Slide 1 hero">
      <div ref={mediaWrapperRef} className="hero-media">
        {/* Legacy markup used a video inside an absolute container with gradient overlays handled via CSS. */}
        {heroMedia.type === "video" ? (
          <video
            ref={videoRef}
            className="hero-video"
            poster={heroMedia.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            data-autoplay="1"
          >
            <source src={heroMedia.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={heroMedia.src}
            alt={heroMedia.alt ?? heroLabel}
            fill
            className="hero-video"
            sizes="100vw"
            priority
          />
        )}
      </div>

      <div className="hero-desktop">
        <div className="container hero-inner hero-desktop-inner">
          <div className="hero-main">
            <p className="hero-kicker">{desktopKicker}</p>

            <h1 ref={heroTitleRef} className="hero-title-main">
              {heroLineElementsDesktop}
            </h1>
          </div>

          <div className="hero-badge-wrap" aria-hidden="true">
            <div className="hero-badge" />
          </div>
        </div>
      </div>

      <div className="hero-mobile">
        <div className="wrap hero-inner hero-mobile-inner">
          <div className="hero-stack">
            <h1 className="hero-title-main">
              {heroLineElementsMobile}
            </h1>

            <p className="hero-kicker">{mobileKicker}</p>

            <div className="hero-badge-wrap" aria-hidden="true">
              <div className="hero-badge" />
            </div>
          </div>
        </div>

        <div className="hero-divider" aria-hidden="true" />
      </div>

      <img
        src="/assets/legacy/slide-01/chill.png"
        alt="Party Fowl – Chill badge"
        decoding="async"
        className="hero-chill"
      />

      <div
        ref={dividerRef}
        className="hero-neon-separator"
        aria-hidden="true"
      />
    </section>
  );
}
