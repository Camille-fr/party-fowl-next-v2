'use client';

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";

import type { RewardsSpotlight } from "@/content/home.mock";

type Slide06RewardsSpotlightProps = {
  data: RewardsSpotlight;
};

const BENEFIT_CARD_STYLE: CSSProperties = {
  flex: "0 1 176px",
  minWidth: 140,
  maxWidth: 176,
};

export default function Slide06RewardsSpotlight({ data }: Slide06RewardsSpotlightProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !videoRef.current) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = (event?: MediaQueryListEvent | MediaQueryList) => {
      const reduceMotion = event ? event.matches : mediaQuery.matches;
      const video = videoRef.current;
      if (!video) {
        return;
      }

      if (reduceMotion) {
        video.pause();
        return;
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          /* ignore autoplay block */
        });
      }
    };

    applyPreference();

    const removeListener = () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", applyPreference);
      } else {
        mediaQuery.removeListener(applyPreference);
      }
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", applyPreference);
    } else {
      mediaQuery.addListener(applyPreference);
    }

    return removeListener;
  }, []);

  const headlineLines = Array.isArray(data.headline)
    ? data.headline
    : data.headline.split("\n").filter(Boolean);

  return (
    <section
      aria-label="Party Fowl rewards spotlight"
      className="relative isolate overflow-hidden px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_6%,rgba(255,45,90,0.25),transparent_58%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_20%,rgba(53,214,255,0.3),transparent_62%)] opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070d] via-[#070a14] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1180px]">
        <div className="rounded-[48px] border border-white/10 bg-white/5 p-6 shadow-[0_32px_120px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center">
            <div className="space-y-6 text-left lg:text-left">
              {data.eyebrow && (
                <p className="text-[11px] uppercase tracking-[0.4em] text-white/70">
                  {data.eyebrow}
                </p>
              )}
              <h2
                className="text-[clamp(38px,9vw,84px)] font-[var(--font-ashwood-condensed)] uppercase tracking-[0.12em] leading-[0.94]"
                style={{
                  textShadow:
                    "0 2px 0 rgba(0,0,0,0.75), 0 0 12px rgba(255,31,43,0.32), 0 0 24px rgba(255,31,43,0.55), 0 0 44px rgba(255,31,43,0.3)",
                }}
              >
                {headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              {data.tagline && (
                <p className="text-sm font-light uppercase tracking-[0.35em] text-white/70">
                  {data.tagline}
                </p>
              )}
              <p className="max-w-3xl text-base leading-relaxed text-white/80">{data.body}</p>

              <div
                aria-label="Rewards benefits"
                className="mt-5 flex w-full max-w-[860px] flex-wrap justify-center gap-3 lg:justify-start"
              >
                {data.perks.map((perk) => (
                  <article
                    key={perk.title}
                    className="flex flex-col items-center gap-3 rounded-[24px] border border-white/10 bg-white/5 px-4 py-5 text-center text-[12px] shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-lg"
                    style={BENEFIT_CARD_STYLE}
                  >
                    <div className="relative flex h-[clamp(98px,8.4vw,132px)] w-[clamp(98px,8.4vw,132px)] items-center justify-center overflow-hidden rounded-[18px]">
                      <Image
                        src={perk.iconSrc}
                        alt={perk.description}
                        width={132}
                        height={132}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <strong className="font-[var(--font-buttergone)] text-[24px] tracking-[0.06em] leading-[1.08] text-white">
                      {perk.title}
                    </strong>
                    <span className="text-[12px] leading-snug text-white/75">{perk.description}</span>
                  </article>
                ))}
              </div>

              {data.supportText && (
                <p className="mt-4 max-w-2xl text-xs text-white/60">{data.supportText}</p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={data.primaryCta.href}
                  className="relative inline-flex items-center justify-center gap-3 rounded-full border border-[#ff1f2b] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.4em] text-[#ff1f2b] shadow-[0_10px_24px_rgba(0,0,0,0.6),0_0_16px_rgba(255,31,43,0.65)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ff7a8d] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070d]"
                  style={{ backdropFilter: "blur(10px)" }}
                >
                  {data.primaryCta.label}
                  <span className="text-xl transition-transform duration-200" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative w-full max-w-[460px]">
                <div className="absolute inset-[-12%] rounded-[48px] bg-[radial-gradient(circle_at_50%_35%,rgba(255,43,91,0.35),transparent_70%)] blur-[32px]" />
                <div className="relative z-10 overflow-hidden rounded-[42px] border border-white/20 bg-black/60 shadow-[0_26px_68px_rgba(0,0,0,0.6)]">
                  <div className="relative aspect-[4/3] w-full">
                    <video
                      ref={videoRef}
                      className="h-full w-full object-contain"
                      src={data.media.src}
                      poster={data.media.poster}
                      aria-label={data.media.alt}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
