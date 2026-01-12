import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./AboutHeroIntro.module.css";

type AboutHeroIntroProps = {
  hero: AboutPageData["hero"];
};

export default function AboutHeroIntro({ hero }: AboutHeroIntroProps) {
  return (
    <section className={styles.hero} aria-labelledby="about-hero-title">
      <div className={styles.copy}>
        {hero.accentTag && <p className={styles.accentTag}>{hero.accentTag}</p>}
        <h1 id="about-hero-title" className={styles.title}>
          {hero.headline}
        </h1>
        <p className={styles.subhead}>{hero.subhead}</p>
      </div>
      <div className={styles.media} aria-hidden="true">
        <div className={styles.mediaInner}>
          <img
            src={hero.bannerMedia.src}
            alt={hero.bannerMedia.alt}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
          <span className={styles.kind}>{hero.bannerMedia.kind}</span>
        </div>
      </div>
    </section>
  );
}
