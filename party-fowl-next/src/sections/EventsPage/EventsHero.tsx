'use client';

import Link from "next/link";

import { cn } from "@/lib/cn";
import AnimatedTitle from "@/components/ui/AnimatedTitle/AnimatedTitle";
import type { CTA } from "@/types/cta";
import type { NewsHero } from "@/lib/news/news.mock";

import styles from "./EventsHero.module.css";

type EventsHeroProps = {
  hero: NewsHero;
};

const CTA_VARIANT_CLASSES: Record<NonNullable<CTA["variant"]>, string> = {
  primary: styles.ctaPrimary,
  secondary: styles.ctaSecondary,
  ghost: styles.ctaGhost,
};

export default function EventsHero({ hero }: EventsHeroProps) {
  if (!hero) {
    return null;
  }
  const titleLines = hero.titleLines ?? [hero.headline ?? "Events & What’s Hot"];
  return (
    <section
      aria-label={hero.headline ?? "Events hero"}
      className={styles.hero}
      id="events-hero"
    >
      <div className={styles.heroContent}>
        {hero.kicker && <p className={styles.kicker}>{hero.kicker}</p>}
        <AnimatedTitle as="h1" lines={titleLines} className={styles.heroTitle} />
        {hero.subheadline && <p className={styles.subheadline}>{hero.subheadline}</p>}
        {hero.description && <p className={styles.description}>{hero.description}</p>}
        {hero.ctas?.length ? (
          <div className={styles.ctaGroup}>
            {hero.ctas.map((cta) => {
              const baseClass = CTA_VARIANT_CLASSES[cta.variant ?? "primary"] ?? styles.ctaPrimary;
              return (
                <Link
                  key={`${cta.label}-${cta.href}`}
                  href={cta.href}
                  className={cn(styles.cta, baseClass)}
                >
                  {cta.label}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className={styles.collage} aria-hidden="true">
        {hero.backgroundMedia?.map((media) => (
          <figure
            key={media.url}
            className={styles.collageItem}
            style={{
              backgroundImage: media.url
                ? `linear-gradient(180deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.82)), url(${media.url})`
                : "none",
            }}
          >
            {media.label ? <span className={styles.collageLabel}>{media.label}</span> : null}
            {media.alt ? (
              <figcaption className={styles.collageCaption}>{media.alt}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}
