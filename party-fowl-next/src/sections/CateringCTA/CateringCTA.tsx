// Legacy sources: party-fowl/src/partials/home/home-04-catering-desktop.html &
// party-fowl/src/partials/home/home-04-catering-mobile.html
// Breakpoint: 1024px (desktop switch)
// Assets: /public/assets/home/slide-04/backgroundslide4.png & /public/assets/home/slide-04/04_catering.mp4
import Link from "next/link";
import type { ReactElement } from "react";

import { cn } from "@/lib/cn";
import type { HomeCateringFeatureKey, HomeCateringPromo } from "@/content/home.mock";
import styles from "./CateringCTA.module.css";
import CateringWaveEnhancer from "./CateringWaveEnhancer";

const FEATURE_ICON_MAP: Record<HomeCateringFeatureKey, ReactElement> = {
  trays: (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 stroke-current"
      fill="none"
    >
      <path
        d="M4.5 19.5l8.8-3.6-5.1-6-3.7 9.6z"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.6 13.8l3-1.2M8.6 16.6l3.2-1.3" strokeWidth={1.4} strokeLinecap="round" />
      <path d="M12.8 8.2l3.8-3.8" strokeWidth={1.6} strokeLinecap="round" />
      <path
        d="M16.6 3.6v2.2M19.6 5.2l2-1M14.8 5l-2-1M18.2 8.2l2.2 1"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <circle cx="20.2" cy="8.4" r="0.9" fill="currentColor" />
      <circle cx="13.4" cy="3.4" r="0.8" fill="currentColor" />
    </svg>
  ),
  rooms: (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 stroke-current"
      fill="none"
    >
      <rect
        x="3.5"
        y="4"
        width="9.5"
        height="16"
        rx="1.4"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="12" r="0.8" fill="currentColor" />
      <circle
        cx="17.5"
        cy="9"
        r="1.9"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="21"
        cy="10.5"
        r="1.6"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 16.2c.6-2 2.3-3.3 4.2-3.3 1.9 0 3.6 1.3 4.2 3.3"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
    </svg>
  ),
  custom: (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 stroke-current"
      fill="none"
    >
      <path d="M3 8h9" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx="9"
        cy="8"
        r="2"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M3 14h9" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx="6"
        cy="14"
        r="2"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M16 7h5l-1 10a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2l-1-10z"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 5v2" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const CTA_SCREEN_READER_TEXT = "Explore Party Fowl catering and events.";

type CateringCTAProps = {
  promo?: HomeCateringPromo | null;
};

const splitTitleLines = (title: string) => {
  const trimmed = title.trim();
  if (!trimmed) {
    return [];
  }

  const toMatch = trimmed.match(/^(.+?)\s+TO\s+(.+)$/i);
  if (toMatch) {
    const first = toMatch[1].trim();
    const second = `TO ${toMatch[2].trim()}`;
    return [first, second];
  }

  const words = trimmed.split(/\s+/);
  if (words.length <= 2) {
    return [trimmed];
  }

  const midpoint = Math.ceil(words.length / 2);
  const first = words.slice(0, midpoint).join(" ");
  const second = words.slice(midpoint).join(" ");
  return [first, second].filter(Boolean);
};

const splitScriptLines = (noteLine?: string | null) => {
  if (!noteLine) {
    return [];
  }

  const trimmed = noteLine.trim();
  if (!trimmed) {
    return [];
  }

  const commaIndex = trimmed.indexOf(",");
  if (commaIndex >= 0 && commaIndex < trimmed.length - 1) {
    const first = trimmed.slice(0, commaIndex + 1).trim();
    const second = trimmed.slice(commaIndex + 1).trim();
    if (second) {
      return [first, second];
    }
  }

  return [trimmed];
};

export default function CateringCTA({ promo }: CateringCTAProps) {
  if (!promo) {
    return null;
  }

  const titleLines = splitTitleLines(promo.title);
  const letterLines = titleLines.map((line) =>
    line.split("").map((char) => (char === " " ? "\u00A0" : char)),
  );
  const scriptLines = splitScriptLines(promo.noteLine);

  const accentPhrase = "big nights.";
  const accentIndex = promo.body.indexOf(accentPhrase);
  const bodyPrefix = accentIndex >= 0 ? promo.body.slice(0, accentIndex) : promo.body;
  const bodyAccent =
    accentIndex >= 0 ? promo.body.slice(accentIndex, accentIndex + accentPhrase.length) : "";
  const bodySuffix = accentIndex >= 0 ? promo.body.slice(accentIndex + accentPhrase.length) : "";

  const renderTitle = (level: "h1" | "h2", id?: string) => {
    const TitleTag = level;
    return (
      <TitleTag className={styles.cateringTitle} aria-label={promo.title} id={id}>
        {letterLines.map((line, lineIndex) => (
          <span key={`${level}-line-${lineIndex}`} className={styles.cateringTitleLine}>
            {line.map((letter, letterIndex) => (
              <span
                key={`${level}-letter-${lineIndex}-${letterIndex}`}
                className={styles.ctLetter}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </TitleTag>
    );
  };

  const subtitleContent = (
    <>
      {bodyPrefix}
      {bodyAccent && <span className={styles.pfCateringAccent}>{bodyAccent}</span>}
      {bodySuffix}
    </>
  );

  const renderFeatures = () => (
    <ul aria-label="Catering highlights" className={styles.pfCateringFeatures}>
      {promo.features.map((feature) => (
        <li key={feature.label} className={styles.pfCateringFeature}>
          <span className={styles.pfCateringFeatureIcon} aria-hidden="true">
            {FEATURE_ICON_MAP[feature.iconKey]}
          </span>
          <span className={styles.pfCateringFeatureText}>{feature.label}</span>
        </li>
      ))}
    </ul>
  );

  const renderScript = () => {
    if (!scriptLines.length) {
      return null;
    }

    return (
      <p className={styles.pfCateringScript}>
        {scriptLines.map((line) => (
          <span key={line} className={styles.pfCateringScriptLine}>
            {line}
          </span>
        ))}
      </p>
    );
  };

  const renderCta = () => (
    <>
      <Link href={promo.ctaHref} aria-label={promo.ctaLabel} className={styles.cta} prefetch={false}>
        <span>{promo.ctaLabel}</span>
        <span aria-hidden="true" className={styles.ctaArrow}>
          →
        </span>
      </Link>
      <p className={styles.srOnly}>{CTA_SCREEN_READER_TEXT}</p>
    </>
  );

  return (
    <section className={styles.slideRoot} aria-label="Catering & Events">
      <div className={cn(styles.pfCatering, styles.desktopVariant)}>
        <div className={styles.desktopWrap}>
          <div className={styles.pfCateringMedia} aria-label="Catering video">
            <video
              className={styles.pfCateringVideo}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              poster={promo.image.src}
              data-defer="visible"
              data-autoplay="1"
            >
              <source src={promo.videoSrc} type="video/mp4" />
            </video>
          </div>

          <aside className={cn(styles.pfCateringCard, styles.desktopCard)} aria-label="Catering details">
            <div className={styles.textContent}>
              {renderTitle("h1")}
              <p className={styles.pfCateringSubtitle}>{subtitleContent}</p>
              {renderFeatures()}
            </div>

            <div className={styles.actionGroup}>
              {renderScript()}
              {renderCta()}
            </div>
          </aside>
        </div>
      </div>

      <div className={cn(styles.pfCatering, styles.mobileVariant)}>
        <div className={styles.mobileWrap} aria-labelledby="catering-mobile-title">
          <div className={styles.pfCateringMedia} aria-label="Catering video">
            <video
              className={styles.pfCateringVideo}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              poster={promo.image.src}
              data-defer="visible"
              data-autoplay="1"
            >
              <source src={promo.videoSrc} type="video/mp4" />
            </video>
          </div>

          <div className={cn(styles.pfCateringCard, styles.mobileCard)}>
            <div className={styles.mobileHeadline}>
              {renderTitle("h2", "catering-mobile-title")}
              <span className={styles.srOnly}>{promo.title}</span>
            </div>

            <p className={styles.pfCateringSubtitle}>{subtitleContent}</p>
            {renderFeatures()}

            <div className={styles.actionGroup}>
              {renderScript()}
              {renderCta()}
            </div>
          </div>
        </div>
      </div>
      <CateringWaveEnhancer
        lineClass={styles.cateringTitleLine}
        letterClass={styles.ctLetter}
      />
    </section>
  );
}
