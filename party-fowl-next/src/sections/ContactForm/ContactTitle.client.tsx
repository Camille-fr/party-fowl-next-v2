'use client';

import { useEffect, useRef } from "react";

type ContactTitleProps = {
  id: string;
};

type LetterState = {
  s: number;
  dy: number;
  rot: number;
  z: number;
  g: number;
};

const attachWave = (titleEl: HTMLElement) => {
  if (!titleEl || titleEl.dataset.splitLetters === "1") {
    return () => {};
  }

  titleEl.dataset.splitLetters = "1";
  const raw = titleEl.textContent || "";
  titleEl.textContent = "";
  const frag = document.createDocumentFragment();
  const letters: HTMLElement[] = [];

  for (const ch of raw) {
    const span = document.createElement("span");
    span.className = "pf-contact__letter";
    span.textContent = ch === " " ? "\u00A0" : ch;
    frag.appendChild(span);
    letters.push(span);
  }

  titleEl.appendChild(frag);
  const N = letters.length;
  if (!N) {
    return () => {};
  }

  const state: LetterState[] = new Array(N).fill(null).map(() => ({ s: 1, dy: 0, rot: 0, z: 0, g: 0 }));
  const target: LetterState[] = new Array(N).fill(null).map(() => ({ s: 1, dy: 0, rot: 0, z: 0, g: 0 }));

  let rafId: number | null = null;
  let inside = false;

  const computeTargets = (idx: number) => {
    const baseMaxBoost = 0.35;
    const falloff = 0.92;
    const maxTilt = 2.0;

    const rect = titleEl.getBoundingClientRect();
    const headroom = Math.max(0, rect.top);
    const safety = Math.max(0.86, Math.min(1, headroom / 90));
    const maxBoost = baseMaxBoost * safety;

    for (let j = 0; j < N; j++) {
      const d = idx < 0 ? Infinity : Math.abs(j - idx);
      const boost = idx < 0 ? 0 : maxBoost * Math.exp(-d * falloff);
      const s = 1 + boost;
      const dy = idx < 0 ? 0 : 1.5 * Math.exp(-d * 1.08) * (boost / Math.max(0.0001, maxBoost));
      const rot =
        idx < 0 ? 0 : (j < idx ? -1 : 1) * maxTilt * Math.exp(-d * 0.85) * (j === idx ? 0 : 1);
      const z = 50 - (idx < 0 ? 0 : d);
      const g =
        idx < 0 ? 0 : Math.max(0, Math.min(1, (boost / Math.max(0.0001, maxBoost)) * 1.0));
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
    let bestDist = Infinity;

    for (let j = 0; j < N; j++) {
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

  titleEl.addEventListener("pointerenter", handlePointerEnter);
  titleEl.addEventListener("pointermove", handlePointerMove);
  titleEl.addEventListener("pointerleave", handlePointerLeave);

  computeTargets(-1);

  return () => {
    titleEl.removeEventListener("pointerenter", handlePointerEnter);
    titleEl.removeEventListener("pointermove", handlePointerMove);
    titleEl.removeEventListener("pointerleave", handlePointerLeave);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }
  };
};

export default function ContactTitle({ id }: ContactTitleProps) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const current = titleRef.current;
    if (!current) {
      return undefined;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !pointerFine) {
      return undefined;
    }

    const lines = Array.from(current.querySelectorAll<HTMLElement>(".pf-contact__title-line"));
    const cleanups: Array<() => void> = lines.map((line) => attachWave(line));

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <h2 id={id} ref={titleRef} className="pf-contact__title">
      <span className="pf-contact__title-line">Get In</span>
      <span className="pf-contact__title-line">Touch</span>
    </h2>
  );
}
