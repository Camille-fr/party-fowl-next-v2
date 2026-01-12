import Image from "next/image";

import type { Location, LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./AboutLocationSection.module.css";

type AboutLocationSectionProps = {
  id: string;
  about: LocationDetailsPageData["about"];
  location: Location;
};

export default function AboutLocationSection({ id, about }: AboutLocationSectionProps) {
  return (
    <section id={id} className={styles.root}>
      <div className={styles.content}>
        <p className={styles.label}>{about.title}</p>
        <h2 className={styles.title}>{about.title}</h2>
        <p className={styles.body}>{about.body}</p>
        {about.cta ? (
          <a href={about.cta.href} className={styles.cta}>
            {about.cta.label}
          </a>
        ) : null}
      </div>
      {about.media ? (
        <div className={styles.media}>
          <Image
            src={about.media.src}
            alt={about.media.alt}
            fill
            className={styles.mediaImage}
            sizes="(min-width: 1024px) 28vw, 80vw"
            priority
          />
          <div className={styles.mediaOverlay} aria-hidden="true" />
        </div>
      ) : (
        <div className={styles.mediaFallback} aria-hidden="true" />
      )}
    </section>
  );
}
