import type { LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./LocationDetailsCTAStrip.module.css";

type LocationDetailsCTAStripProps = {
  ctaStrip: LocationDetailsPageData["ctaStrip"];
};

export default function LocationDetailsCTAStrip({ ctaStrip }: LocationDetailsCTAStripProps) {
  return (
    <div className={styles.strip}>
      <p className={styles.headline}>{ctaStrip.headline}</p>
      <div className={styles.buttons}>
        {ctaStrip.buttons.map((button) => (
          <a
            key={button.label}
            href={button.href}
            className={button.kind === "primary" ? styles.primary : styles.secondary}
            target="_blank"
            rel="noreferrer"
          >
            {button.label}
          </a>
        ))}
      </div>
    </div>
  );
}
