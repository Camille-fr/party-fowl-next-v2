'use client';

import Image from "next/image";
import type { CSSProperties } from "react";

import type { NewsCategory, NewsItem } from "@/lib/news/news.mock";

import styles from "./NewsItemsGrid.module.css";

type NewsItemsGridProps = {
  id?: string;
  categories: NewsCategory[];
  items: NewsItem[];
  activeCategory: string;
};

export default function NewsItemsGrid({
  id = "news-items-grid",
  categories,
  items,
  activeCategory,
}: NewsItemsGridProps) {
  const filteredItems =
    activeCategory === "all" ? items : items.filter((item) => item.categorySlug === activeCategory);

  return (
    <section
      id={id}
      className={styles.section}
      aria-live="polite"
      aria-label="News dispatch grid"
    >
      {!filteredItems.length ? (
        <div className={styles.empty}>
          No news items match that category yet. Check back soon for fresh dispatches.
        </div>
      ) : (
        <div className={styles.grid} role="list">
          {filteredItems.map((item) => {
            const category = categories.find((entry) => entry.slug === item.categorySlug);
            const accent = category?.accent ?? "#7fd9ff";
            const glowTone = accent.length === 7 ? `${accent}33` : accent;
            const badgeTone = accent.length === 7 ? `${accent}2a` : accent;
            const cardStyle = {
              "--card-accent": accent,
              "--card-glow": glowTone,
            } as CSSProperties;
            const formattedDate = item.date
              ? new Date(item.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : null;

            return (
            <article
              key={item.id}
              className={styles.card}
              style={cardStyle}
              aria-labelledby={`news-card-title-${item.id}`}
              role="listitem"
            >
              <div className={styles.mediaWrapper}>
                {item.image ? (
                  <Image
                    src={item.image.url}
                    alt={item.image.alt ?? item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className={styles.mediaImage}
                    priority={item.featured ?? false}
                  />
                ) : (
                  <div className={styles.mediaPlaceholder} />
                )}
                <div className={styles.mediaTint} aria-hidden="true" />
                <div className={styles.mediaBadgeRow}>
                  <span
                    className={styles.categoryBadge}
                    style={{
                      borderColor: accent,
                      color: accent,
                      backgroundColor: badgeTone,
                    }}
                  >
                    {category?.label ?? "News"}
                  </span>
                  {formattedDate && (
                    <span className={styles.dateBadge}>{formattedDate}</span>
                  )}
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 id={`news-card-title-${item.id}`} className={styles.title}>
                  {item.title}
                </h3>
                <p className={styles.excerpt}>{item.excerpt}</p>
              </div>

              <div className={styles.cardFooter}>
                <p className={styles.meta}>{formattedDate ?? "Party Fowl dispatch"}</p>
                <button type="button" className={styles.readCta} aria-disabled="true">
                  Read story <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    )}
    </section>
  );
}
