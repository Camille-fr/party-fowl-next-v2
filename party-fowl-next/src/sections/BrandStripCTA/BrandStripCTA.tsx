'use client';

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

import styles from "./BrandStripCTA.module.css";

import type { HomeCelebrateCTA } from "@/content/home.mock";

const DEFAULT_TEXTURE = "/assets/legacy/slide-07/home-06-cta-bg.png";
const FALLBACK_TEXTURE = "/assets/legacy/slide-07/background.png";
const DEFAULT_VIDEO = "/assets/legacy/slide-07/home_06_title.mp4";

type ActionKey = "primary" | "secondary";

const variantClasses: Record<ActionKey, string> = {
  primary: styles.btnOrder,
  secondary: styles.btnLocations,
};

type BrandStripCTAProps = {
  content?: HomeCelebrateCTA;
};

type SectionStyleProps = CSSProperties & {
  "--home-cta-texture"?: string;
  "--home-cta-fallback"?: string;
};

export default function BrandStripCTA({ content }: BrandStripCTAProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !videoRef.current) return;

    const video = videoRef.current;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyPreference = (event?: MediaQueryListEvent | MediaQueryList) => {
      const reduceMotion = event ? event.matches : mediaQuery.matches;
      if (reduceMotion) {
        video.pause();
        return;
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          /* ignore blocked autoplay */
        });
      }
    };

    applyPreference();

    const listener = (event: MediaQueryListEvent) => applyPreference(event);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", listener);
    } else {
      mediaQuery.addListener(listener);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", listener);
      } else {
        mediaQuery.removeListener(listener);
      }
    };
  }, []);

  if (!content) {
    return null;
  }

  const { body, textureSrc, videoSrc, videoPoster, ctaPrimary, ctaSecondary } = content;
  const subtitleText = body?.trim();

  if (!subtitleText || !ctaPrimary || !ctaSecondary) {
    return null;
  }

  const backgroundTexture = textureSrc ?? DEFAULT_TEXTURE;
  const sectionStyle: SectionStyleProps = {
    "--home-cta-texture": `url(${backgroundTexture})`,
    "--home-cta-fallback": `url(${FALLBACK_TEXTURE})`,
  };

  const videoSource = videoSrc ?? DEFAULT_VIDEO;
  const posterSource = videoPoster ?? backgroundTexture;

  const actions: { cta: HomeCelebrateCTA["ctaPrimary"]; key: ActionKey }[] = [
    { cta: ctaPrimary, key: "primary" },
    { cta: ctaSecondary, key: "secondary" },
  ];

  return (
    <section className={styles.cta} aria-label={subtitleText} style={sectionStyle}>
      <div aria-hidden="true" className={styles.gradientBlur} />
      <div aria-hidden="true" className={styles.gradientShade} />

      <span aria-hidden="true" className={styles.ctaNeonLine} />
      <span aria-hidden="true" className={`${styles.ctaNeonLine} ${styles.ctaNeonLineBottom}`} />

      <div className={styles.wrap}>
        <div className={styles.headlineVideo}>
          <div className={styles.videoMask}>
            <video
              ref={videoRef}
              className="relative z-0 w-full h-full"
              src={videoSource}
              poster={posterSource}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
        </div>

        <p className={styles.subtitle}>{subtitleText}</p>

        <div className={styles.btnRow} role="group" aria-label="Call to action buttons">
          {actions.map(({ cta, key }) => (
            <Link
              key={`${cta.label}-${cta.href}-${key}`}
              href={cta.href}
              className={`${styles.btnPill} ${variantClasses[key]}`}
              aria-label={cta.description ?? cta.label}
            >
              {cta.iconSrc && (
                <span className={styles.btnIcon}>
                  <Image src={cta.iconSrc} alt="" width={20} height={20} />
                </span>
              )}
              <span className={styles.btnLabel}>{cta.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
