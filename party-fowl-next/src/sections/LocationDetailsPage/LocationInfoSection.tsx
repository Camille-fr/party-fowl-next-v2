import Image from "next/image";

import type { LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./LocationInfoSection.module.css";

type LocationInfoSectionProps = {
  id: string;
  info: LocationDetailsPageData["info"];
};

export default function LocationInfoSection({ id, info }: LocationInfoSectionProps) {
  return (
    <section id={id} className={styles.root}>
      <div className={styles.card}>
        <p className={styles.label}>Location Info</p>
        <h2 className={styles.title}>{info.title}</h2>
        <ul className={styles.list}>
          {info.bullets.map((bullet) => (
            <li key={`${bullet.label}-${bullet.value}`} className={styles.item}>
              <span className={styles.bulletLabel}>{bullet.label}</span>
              <p className={styles.bulletValue}>{bullet.value}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.teaser}>
        {info.mapTeaser ? (
          <Image
            src={info.mapTeaser.src}
            alt={info.mapTeaser.alt}
            fill
            className={styles.teaserImage}
            sizes="(min-width: 1024px) 40vw, 90vw"
            priority
          />
        ) : (
          <div className={styles.teaserFallback} aria-hidden="true" />
        )}
        <div className={styles.teaserLabel}>Mocked Map Teaser</div>
      </div>
    </section>
  );
}
