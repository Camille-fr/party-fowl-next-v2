import Image from "next/image";

import { cn } from "@/lib/cn";
import type { HomeNewsUpdate } from "@/content/home.mock";

import styles from "./WhatsHotCard.module.css";

const TAG_CLASS_MAP: Record<string, string> = {
  deal: styles.latestCardTagDeal,
  event: styles.latestCardTagEvent,
  give: styles.latestCardTagGive,
  new: styles.latestCardTagNew,
};

type WhatsHotCardProps = {
  item: HomeNewsUpdate;
  className?: string;
};

export default function WhatsHotCard({ item, className }: WhatsHotCardProps) {
  const excerpt = item.excerpt;
  const tags = item.tags ?? [];
  const microText = item.metaLabel ?? item.date;
  const showDate = Boolean(item.metaLabel && item.date);

  return (
    <article
      aria-label={item.title}
      className={cn(styles.latestCard, className)}
    >
      <a href={item.href} className={styles.latestCardLink}>
        <div className={styles.latestCardMedia}>
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width: 1024px) 360px, 90vw"
            className={styles.latestCardImage}
            priority={false}
          />
          <div className={styles.latestCardMediaOverlay} aria-hidden="true" />
        </div>
        <div className={styles.latestCardBody}>
          {tags.length > 0 && (
            <div className={styles.latestCardTags}>
              {tags.map((tag) => {
                const key = tag.toLowerCase();
                return (
                  <span
                    key={`${item.title}-${tag}`}
                    className={cn(styles.latestCardTag, TAG_CLASS_MAP[key])}
                  >
                    {tag.toUpperCase()}
                  </span>
                );
              })}
            </div>
          )}
          <h3 className={styles.latestCardTitle}>{item.title}</h3>
          {excerpt && <p className={styles.latestCardCopy}>{excerpt}</p>}
        </div>
      </a>
      <div className={styles.latestCardMeta} aria-hidden="true">
        <span className={styles.latestCardRule} />
        {microText && <span className={styles.latestCardMicro}>{microText}</span>}
        {showDate && <span className={styles.latestCardDate}>{item.date}</span>}
      </div>
    </article>
  );
}
