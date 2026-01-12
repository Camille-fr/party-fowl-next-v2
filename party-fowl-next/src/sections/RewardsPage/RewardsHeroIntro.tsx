import Link from "next/link";

import type { RewardsPageData } from "@/lib/rewards/rewards.mock";
import styles from "./RewardsHeroIntro.module.css";

type RewardsHeroIntroProps = {
  hero: RewardsPageData["hero"];
};

export default function RewardsHeroIntro({ hero }: RewardsHeroIntroProps) {
  return (
    <section className={styles.hero} aria-labelledby="rewards-hero-title">
      <div className={styles.copy}>
        <p className={styles.kicker}>{hero.kicker}</p>
        <h1 id="rewards-hero-title" className={styles.headline}>
          {hero.headline}
        </h1>
        <p className={styles.subheadline}>{hero.subheadline}</p>
        <p className={styles.description}>{hero.description}</p>
        <div className={styles.ctaGroup}>
          {hero.ctas.map((cta) => {
            const variantClass = cta.variant === "secondary" ? styles.secondary : styles.primary;
            return (
              <Link
                key={`${cta.label}-${cta.href}`}
                href={cta.href}
                className={`${styles.ctaButton} ${variantClass}`}
              >
                {cta.label}
              </Link>
            );
          })}
        </div>
      </div>
      <div className={styles.mediaShell}>
        <div className={styles.mediaGrid}>
          {hero.backgroundMedia.map((media) => (
            <article key={media.id} className={styles.mediaCard}>
              <img src={media.url} alt={media.alt} className={styles.mediaImage} loading="lazy" />
              {media.label && <span className={styles.mediaLabel}>{media.label}</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
