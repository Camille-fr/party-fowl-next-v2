'use client';

import { cn } from "@/lib/cn";
import type { MenuCTAStrip } from "@/types/menu-page";

import styles from "./MenuCTAStrip.module.css";

type MenuCTAStripProps = {
  strip: MenuCTAStrip;
};

export default function MenuCTAStrip({ strip }: MenuCTAStripProps) {
  return (
    <section className={styles.strip} aria-label="Menu call to action">
      <div className={styles.body}>
        <h2 className={styles.headline}>{strip.headline}</h2>
        {strip.body && <p className={styles.subtitle}>{strip.body}</p>}
        <div className={styles.buttonRow}>
          {strip.buttons.map((button) => (
            <a
              key={button.label}
              href={button.href}
              className={cn(
                "menu-cta",
                styles.button,
                button.variant === "primary" && styles.buttonPrimary,
                button.variant === "secondary" && styles.buttonSecondary,
              )}
            >
              {button.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
