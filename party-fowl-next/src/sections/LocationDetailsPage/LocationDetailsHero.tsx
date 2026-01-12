import Image from "next/image";

import { cn } from "@/lib/cn";
import type { Location, LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./LocationDetailsHero.module.css";

type LocationDetailsHeroProps = {
  location: Location;
  hero: LocationDetailsPageData["hero"];
};

export default function LocationDetailsHero({ location, hero }: LocationDetailsHeroProps) {
  return (
    <section className={styles.root}>
      <div className={styles.copy}>
        <p className={styles.kicker}>{location.city}</p>
        <h1 className={styles.headline}>{hero.headline}</h1>
        {hero.subhead ? <p className={styles.subhead}>{hero.subhead}</p> : null}
        <div className={styles.address}>
          <p>{location.address1}</p>
          {location.address2 ? <p>{location.address2}</p> : null}
          <p>
            {location.city}, {location.state} {location.zip}
          </p>
          {location.phone ? <p>{location.phone}</p> : null}
        </div>
        <div className={styles.ctas}>
          {hero.primaryCtas.map((cta) => {
            const isExternal = /^https?:\/\//.test(cta.href);
            return (
              <a
                key={cta.label}
                href={cta.href}
                className={cn(styles.cta, cta.kind === "primary" ? styles.primary : styles.secondary)}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
              >
                {cta.label}
              </a>
            );
          })}
        </div>
      </div>
      <div className={styles.mediaWrapper}>
        {location.heroMedia?.kind === "image" ? (
          <div className={styles.media}>
            <Image
              src={location.heroMedia.src}
              alt={location.heroMedia.alt}
              fill
              className={styles.mediaImage}
              sizes="(min-width: 1024px) 35vw, 80vw"
              priority
            />
          </div>
        ) : (
          <div className={styles.mediaFallback} aria-hidden="true" />
        )}
      </div>
    </section>
  );
}
