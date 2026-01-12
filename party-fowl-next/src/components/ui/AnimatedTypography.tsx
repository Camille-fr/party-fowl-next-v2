'use client';

import { useEffect, useRef } from "react";

import "@/sections/HeroCarousel/HeroCarousel.module.css";

const HERO_LINE_CLASSES = ["hero-line-ashwood", "hero-line-extrabold", "hero-line-cheap"];

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

type AnimatedTypographyProps = {
  lines: string[];
  className?: string;
  ariaLabel?: string;
  id?: string;
};

export default function AnimatedTypography(props: AnimatedTypographyProps) {
  const { lines, className, ariaLabel, id } = props;
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroLinesKey = lines.join("|");

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    if (motionQuery.matches || !pointerQuery.matches || !desktopQuery.matches) {
      return undefined;
    }

    const titleEl = heroTitleRef.current;
    if (!titleEl) {
      return undefined;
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
        span.textContent = char === " " ? "\u00A0" : char;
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
        const baseMaxBoost = 0.62;
        const falloff = 0.9;
        const maxTilt = 3.2;
        const rect = line.getBoundingClientRect();
        const headroom = Math.max(0, rect.top);
        const safety = Math.max(0.86, Math.min(1, headroom / 90));
        const maxBoost = baseMaxBoost * safety;

        for (let j = 0; j < letters.length; j += 1) {
          const distance = idx < 0 ? Infinity : Math.abs(j - idx);
          const boost = idx < 0 ? 0 : maxBoost * Math.exp(-distance * falloff);
          const scale = 1 + boost;
          const dy =
            idx < 0 ? 0 : 2.8 * Math.exp(-distance * 1.08) * (boost / Math.max(0.0001, maxBoost));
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

  const heroLines = lines.map((line, index) => (
    <span
      key={`animated-typography-line-${index}`}
      className={cn("hero-line", HERO_LINE_CLASSES[index] ?? HERO_LINE_CLASSES[HERO_LINE_CLASSES.length - 1])}
    >
      {line}
    </span>
  ));

  const computedAriaLabel = ariaLabel ?? (lines.length ? lines.join(" ") : undefined);
  const headingId = id ?? undefined;
  const idProps = headingId ? { id: headingId } : undefined;

  return (
    <h1
      {...idProps}
      ref={heroTitleRef}
      className={cn("hero-title-main", className)}
      aria-label={computedAriaLabel}
    >
      {heroLines}
    </h1>
  );
}
