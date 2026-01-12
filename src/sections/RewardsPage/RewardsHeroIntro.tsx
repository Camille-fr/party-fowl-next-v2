import Image from "next/image";

import Button from "@/components/ui/Button";
import type { RewardsHero } from "@/lib/rewards/rewards.mock";

import styles from "./RewardsHeroIntro.module.css";

type RewardsHeroIntroProps = {
  hero: RewardsHero;
};

export default function RewardsHeroIntro({ hero }: RewardsHeroIntroProps) {
  return (
    <section className={styles.hero} aria-labelledby="rewards-hero-title">
      <div className={styles.heroContent}>
        {hero.subheadline && <p className={styles.kicker}>{hero.subheadline}</p>}
        <h1 id="rewards-hero-title" className={styles.title}>
          {hero.headline}
        </h1>
        {hero.description && <p className={styles.description}>{hero.description}</p>}
        <div className={styles.ctaGroup}>
          {hero.ctas.map((cta) => (
            <Button
              key={cta.label}
              href={cta.href}
              variant={cta.variant ?? "primary"}
              className={styles.heroButton}
            >
              {cta.label}
            </Button>
          ))}
        </div>
      </div>

      <div className={styles.media} aria-hidden="true">
        <div className={styles.mediaGrid}>
          {hero.backgroundMedia.map((media, index) => (
            <div key={`${media.url}-${index}`} className={styles.mediaCard}>
              <div className={styles.mediaInner}>
                <Image
                  src={media.url}
                  alt={media.alt ?? ""}
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.mediaBadge}>Rewards</div>
      </div>
    </section>
  );
}
