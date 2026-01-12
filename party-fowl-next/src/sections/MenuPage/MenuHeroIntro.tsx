'use client';

import Image from "next/image";

import AnimatedTypography from "@/components/ui/AnimatedTypography";
import Button from "@/components/ui/Button";
import type { MenuHeroSection } from "@/types/menu-page";

import styles from "./MenuHeroIntro.module.css";

type MenuHeroIntroProps = {
  hero: MenuHeroSection;
};

export default function MenuHeroIntro({ hero }: MenuHeroIntroProps) {
  return (
    <section className={styles.hero} aria-labelledby="menu-hero-title">
      <div className={styles.heroContent}>
        {hero.kicker && <p className={styles.kicker}>{hero.kicker}</p>}

        <AnimatedTypography
          id="menu-hero-title"
          lines={hero.titleLines}
          className={styles.title}
          ariaLabel={hero.titleLines.join(" ")}
        />

        <p className={styles.subline}>{hero.subheadline}</p>
        {hero.description && <p className={styles.description}>{hero.description}</p>}

        <div className={styles.ctaRow}>
          {hero.ctas.map((cta) => (
            <Button
              key={cta.label}
              href={cta.href}
              variant={cta.variant ?? "primary"}
              className={styles.ctaButton}
            >
              {cta.label}
            </Button>
          ))}
        </div>
      </div>

      <div className={styles.mediaColumn} aria-hidden="true">
        <span className={styles.mediaGlow} />
        <div className={styles.mediaStack}>
          {hero.backgroundMedia.map((media) => (
            <figure key={media.id} className={styles.mediaFrame}>
              <div className={styles.mediaInner}>
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className={styles.mediaImage}
                  priority={media.id === "hero-1"}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
