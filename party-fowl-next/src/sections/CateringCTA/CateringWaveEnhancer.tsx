'use client';

import { useEffect } from "react";

type CateringWaveEnhancerProps = {
  lineClass: string;
  letterClass: string;
};

export default function CateringWaveEnhancer({
  lineClass,
  letterClass,
}: CateringWaveEnhancerProps) {
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return undefined;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !pointerFine) {
      return undefined;
    }

    const titleLines = Array.from(
      document.querySelectorAll<HTMLElement>(`.${lineClass}`),
    );
    const cleanups: Array<() => void> = [];

    titleLines.forEach((line) => {
      const letters = Array.from(line.querySelectorAll<HTMLElement>(`.${letterClass}`));
      if (!letters.length) {
        return;
      }

      const state = letters.map(() => ({ s: 1, dy: 0, rot: 0, z: 0, g: 0 }));
      const target = letters.map(() => ({ s: 1, dy: 0, rot: 0, z: 0, g: 0 }));
      let animationId: number | null = null;
      let inside = false;

      const computeTargets = (idx: number) => {
        const baseMaxBoost = 0.35;
        const falloff = 0.92;
        const maxTilt = 2.0;
        const rect = line.getBoundingClientRect();
        const headroom = Math.max(0, rect.top);
        const safety = Math.max(0.86, Math.min(1, headroom / 90));
        const maxBoost = baseMaxBoost * safety;

        letters.forEach((_, j) => {
          const distance = idx < 0 ? Infinity : Math.abs(j - idx);
          const boost = idx < 0 ? 0 : maxBoost * Math.exp(-distance * falloff);
          const scale = 1 + boost;
          const dy =
            idx < 0
              ? 0
              : 1.5 * Math.exp(-distance * 1.08) * (boost / Math.max(0.0001, maxBoost));
          const rot =
            idx < 0
              ? 0
              : (j < idx ? -1 : 1) *
                maxTilt *
                Math.exp(-distance * 0.85) *
                (j === idx ? 0 : 1);
          const depth = 50 - (idx < 0 ? 0 : distance);
          const glow =
            idx < 0
              ? 0
              : Math.max(
                  0,
                  Math.min(1, (boost / Math.max(0.0001, maxBoost)) * 1.0),
                );

          target[j] = { s: scale, dy, rot, z: depth, g: glow };
        });
      };

      const animate = () => {
        let moving = false;
        const easing = 0.22;
        for (let j = 0; j < letters.length; j += 1) {
          const current = state[j];
          const next = target[j];
          current.s += (next.s - current.s) * easing;
          current.dy += (next.dy - current.dy) * easing;
          current.rot += (next.rot - current.rot) * easing;
          current.z += (next.z - current.z) * easing;
          current.g += (next.g - current.g) * 0.28;

          const letter = letters[j];
          letter.style.setProperty("--scale", current.s.toFixed(3));
          letter.style.setProperty("--dy", `${current.dy.toFixed(2)}px`);
          letter.style.setProperty("--rot", `${current.rot.toFixed(2)}deg`);
          letter.style.setProperty("--z", current.z.toFixed(0));
          letter.style.setProperty("--glow", current.g.toFixed(3));

          if (
            Math.abs(next.s - current.s) > 0.002 ||
            Math.abs(next.dy - current.dy) > 0.02 ||
            Math.abs(next.rot - current.rot) > 0.02
          ) {
            moving = true;
          }
        }

        if (moving || inside) {
          animationId = requestAnimationFrame(animate);
        } else {
          animationId = null;
        }
      };

      const ensureAnimation = () => {
        if (!animationId) {
          animationId = requestAnimationFrame(animate);
        }
      };

      const nearestIndexFromClientX = (x: number) => {
        let best = -1;
        let bestDistance = Infinity;
        letters.forEach((letter, index) => {
          const rect = letter.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const distance = Math.abs(x - centerX);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = index;
          }
        });
        return best;
      };

      const handlePointerEnter = () => {
        inside = true;
      };
      const handlePointerMove = (event: PointerEvent) => {
        inside = true;
        const targetIndex = nearestIndexFromClientX(event.clientX);
        computeTargets(targetIndex);
        ensureAnimation();
      };
      const handlePointerLeave = () => {
        inside = false;
        computeTargets(-1);
        ensureAnimation();
      };

      computeTargets(-1);
      line.addEventListener("pointerenter", handlePointerEnter);
      line.addEventListener("pointermove", handlePointerMove);
      line.addEventListener("pointerleave", handlePointerLeave);

      cleanups.push(() => {
        line.removeEventListener("pointerenter", handlePointerEnter);
        line.removeEventListener("pointermove", handlePointerMove);
        line.removeEventListener("pointerleave", handlePointerLeave);
        if (animationId) {
          cancelAnimationFrame(animationId);
        }
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [lineClass, letterClass]);

  return null;
}
