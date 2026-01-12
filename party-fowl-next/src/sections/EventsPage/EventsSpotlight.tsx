'use client';

import AnimatedTitle from "@/components/ui/AnimatedTitle/AnimatedTitle";
import type { EventsHighlight } from "@/lib/news/news.mock";

import styles from "./EventsSpotlight.module.css";

type EventsSpotlightProps = {
  highlights?: EventsHighlight[];
};

const TITLE_LINES = ["Night Moves", "Curated For You"];

export default function EventsSpotlight({ highlights }: EventsSpotlightProps) {
  if (!highlights?.length) {
    return null;
  }

  return (
    <section className={styles.spotlight} aria-label="Event highlights">
      <div className={styles.header}>
        <AnimatedTitle as="h2" lines={TITLE_LINES} className={styles.headerTitle} />
        <p className={styles.headerCopy}>
          These are the moments we keep on repeat—limited, electric, and engineered for the crew that never
          settles.
        </p>
      </div>
      <div className={styles.grid}>
        {highlights.map((highlight) => (
          <article key={highlight.id} className={styles.card}>
            <div
              className={styles.cardMedia}
              style={{
                backgroundImage: highlight.image.url
                  ? `linear-gradient(180deg, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.85)), url(${highlight.image.url})`
                  : undefined,
              }}
            >
              <span className={styles.cardTag}>{highlight.tag}</span>
            </div>
            <div className={styles.cardBody}>
              <p className={styles.cardMeta}>
                <span>{highlight.date}</span>
                <span className={styles.cardLocation}>{highlight.location}</span>
              </p>
              <h3 className={styles.cardTitle}>{highlight.title}</h3>
              <p className={styles.cardDescription}>{highlight.description}</p>
              <div className={styles.cardFooter}>
                <span className={styles.cardStatus}>{highlight.status}</span>
                <span className={styles.cardInvite}>{highlight.invite}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
