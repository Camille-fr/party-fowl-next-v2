'use client';

import { useEffect, useRef, type ElementType, type RefObject } from "react";

import { cn } from "@/lib/cn";

import styles from "./AnimatedTitle.module.css";

type AnimatedTitleProps = {
  lines: string[];
  as?: ElementType;
  className?: string;
};

const renderTitleLine = (line: string, index: number) => (
  <span key={`${line}-${index}`} className={styles.line} data-title-line>
    {Array.from(line).map((character, index) => (
      <span key={`${line}-${index}`} className={styles.letter}>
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

const useAnimatedTitleWave = (titleRef: RefObject<HTMLElement | null>) => {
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
    const letterSelector = `.${styles.letter}`;
    const cleanups = lines.map((line) => {
      if (!line || line.dataset.waveAttached === "1") {
        return () => {};
      }

      line.dataset.waveAttached = "1";
      const letters = Array.from(line.querySelectorAll<HTMLElement>(letterSelector));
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

export default function AnimatedTitle({ lines, as: Component = "div", className }: AnimatedTitleProps) {
  const titleRef = useRef<HTMLElement | null>(null);
  useAnimatedTitleWave(titleRef);
  return (
    <Component ref={titleRef as RefObject<HTMLElement>} className={cn(styles.title, className)}>
      {lines.map((line, index) => renderTitleLine(line, index))}
    </Component>
  );
}
