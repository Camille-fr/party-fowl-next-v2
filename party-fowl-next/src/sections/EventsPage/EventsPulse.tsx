'use client';

import AnimatedTitle from "@/components/ui/AnimatedTitle/AnimatedTitle";
import type { EventsPulseUpdate } from "@/lib/news/news.mock";

import styles from "./EventsPulse.module.css";

type EventsPulseProps = {
  updates?: EventsPulseUpdate[];
};

const TITLE_LINES = ["Pulse Report", "Bright Drops"];

export default function EventsPulse({ updates }: EventsPulseProps) {
  if (!updates?.length) {
    return null;
  }

  return (
    <section className={styles.pulse} aria-label="Pulse updates">
      <div className={styles.header}>
        <AnimatedTitle as="h2" lines={TITLE_LINES} className={styles.headerTitle} />
        <p className={styles.headerCopy}>
          Consider this the neon digest. From sneak previews to midnight pours, we condense the pulse into
          an editorial scroll.
        </p>
      </div>
      <div className={styles.list}>
        {updates.map((update) => (
          <article key={update.id} className={styles.item}>
            <p className={styles.when}>{update.when}</p>
            <h3 className={styles.itemTitle}>{update.headline}</h3>
            <p className={styles.itemDetail}>{update.detail}</p>
            <span className={styles.itemVibe}>{update.vibe}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
