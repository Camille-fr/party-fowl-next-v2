'use client';

import { cn } from "@/lib/cn";
import type { NewsCTA } from "@/lib/news/news.mock";

import styles from "./NewsCTAStrip.module.css";

type NewsCTAStripProps = {
  strip: NewsCTA;
  className?: string;
};

const variantClasses: Record<string, string> = {
  primary: styles.ctaPrimary,
  secondary: styles.ctaSecondary,
};

export default function NewsCTAStrip({ strip, className }: NewsCTAStripProps) {
  return (
    <section className={cn(styles.strip, className)} aria-label="News call to action">
      <div className={styles.backgroundGlow} aria-hidden="true" />
      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.headline}>{strip.headline}</p>
          {strip.description && <p className={styles.description}>{strip.description}</p>}
        </div>

        <div className={styles.buttonRow}>
          {strip.buttons.map((button) => (
            <a
              key={button.label}
              href={button.href}
              className={cn(styles.cta, variantClasses[button.variant ?? "primary"])}
            >
              <span>{button.label}</span>
              <span className={styles.ctaIcon} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
