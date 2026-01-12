import Link from "next/link";

import type {
  HomeCateringFeatureKey,
  HomeCateringPromo,
} from "@/content/home.mock";
import styles from "./CateringPromo.module.css";

const DEFAULT_VIDEO_SRC = "/assets/home/slide-04/04_catering.mp4";
const ACCENT_PHRASE = "big nights.";

const FEATURE_ICON_MAP: Record<HomeCateringFeatureKey, JSX.Element> = {
  trays: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M4.5 19.5l8.8-3.6-5.1-6-3.7 9.6z"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.6 13.8l3-1.2" strokeWidth={1.4} strokeLinecap="round" />
      <path d="M8.6 16.6l3.2-1.3" strokeWidth={1.4} strokeLinecap="round" />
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect
        x="3.5"
        y="4"
        width="9.5"
        height="16"
        rx="1.4"
        strokeWidth={1.6}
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M3 8h9"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="9"
        cy="8"
        r="2"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 14h9"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="6"
        cy="14"
        r="2"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 7h5l-1 10a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2l-1-10z"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 5v2" strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  ),
};

type CateringPromoProps = {
  promo: HomeCateringPromo;
};

export default function CateringPromo({ promo }: CateringPromoProps) {
  if (!promo) {
    return null;
  }

  const scriptLines = promo.noteLine
    ? promo.noteLine
        .split(",")
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  const accentIndex = promo.body.toLowerCase().indexOf(ACCENT_PHRASE);
  const hasAccent = accentIndex >= 0;
  const subtitlePrefix = hasAccent
    ? promo.body.slice(0, accentIndex).trimEnd()
    : promo.body;
  const accentText = hasAccent
    ? promo.body.slice(accentIndex, accentIndex + ACCENT_PHRASE.length)
    : "";
  const videoSrc = promo.videoSrc ?? DEFAULT_VIDEO_SRC;

  return (
    <section
      className={styles.catering}
      aria-label="Catering & Events promotion"
    >
      <div aria-hidden="true" className={styles.glowPulse} />
      <div aria-hidden="true" className={styles.glowAccent} />
      <div className={styles.wrap}>
        <div
          className={styles.media}
          aria-label={promo.image.alt ?? "Catering media"}
        >
          <video
            className={styles.video}
            poster={promo.image.src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>

        <aside className={styles.card} aria-label="Catering details">
          <p className={styles.eyebrow}>{promo.eyebrow}</p>
          <h2 className={styles.headline}>{promo.title}</h2>
          <p className={styles.subtitle}>
            {subtitlePrefix}
            {accentText ? (
              <>
                {" "}
                <span className={styles.accent}>{accentText}</span>
              </>
            ) : null}
          </p>

          <ul className={styles.features} aria-label="Catering highlights">
            {promo.features.map((feature) => (
              <li key={feature.label} className={styles.feature}>
                <span className={styles.featureIcon} aria-hidden="true">
                  {FEATURE_ICON_MAP[feature.iconKey]}
                </span>
                <span className={styles.featureLabel}>{feature.label}</span>
              </li>
            ))}
          </ul>

          {scriptLines.length > 0 && (
            <p className={styles.script}>
              {scriptLines.map((line, index) => (
                <span key={`${line}-${index}`} className={styles.scriptLine}>
                  {line}
                </span>
              ))}
            </p>
          )}

          <Link
            href={promo.ctaHref}
            aria-label={promo.ctaLabel}
            className={styles.cta}
          >
            <span>{promo.ctaLabel}</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              →
            </span>
          </Link>

          <p className="sr-only">Explore Party Fowl catering and events.</p>
        </aside>
      </div>
    </section>
  );
}
