'use client';

import Image from "next/image";

import type { NewsHero } from "@/lib/news/news.mock";

import styles from "./NewsHeroIntro.module.css";

type NewsHeroIntroProps = {
  hero: NewsHero;
};

export default function NewsHeroIntro({ hero }: NewsHeroIntroProps) {
  const heroLines = hero.titleLines?.length ? hero.titleLines : [hero.headline];
  const heroMedia = hero.backgroundMedia?.slice(0, 3) ?? [];

  return (
    <section className={styles.hero} aria-labelledby="news-hero-heading">
      <div className={styles.textureLayer} aria-hidden="true" />
      <div className={styles.pulseLayer} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          {hero.kicker && <p className={styles.kicker}>{hero.kicker}</p>}
          <h1 id="news-hero-heading" className={styles.title}>
            {heroLines.map((line, index) => (
              <span key={`${line}-${index}`} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </h1>
          {hero.subheadline && <p className={styles.subline}>{hero.subheadline}</p>}
          {hero.description && <p className={styles.description}>{hero.description}</p>}
        </div>

        {heroMedia.length > 0 && (
          <div className={styles.mediaStack} aria-hidden="true">
            {heroMedia.map((media, index) => (
              <div key={`${media.url}-${index}`} className={styles.mediaItem}>
                <div className={styles.mediaFrame}>
                  <Image
                    src={media.url}
                    alt={media.alt ?? hero.headline}
                    fill
                    sizes="(max-width: 768px) 100vw, min(280px, 45vw)"
                    className={styles.mediaImage}
                    priority={index === 0}
                  />
                  <div className={styles.frameGlow} aria-hidden="true" />
                </div>
                {media.label && <span className={styles.mediaLabel}>{media.label}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
