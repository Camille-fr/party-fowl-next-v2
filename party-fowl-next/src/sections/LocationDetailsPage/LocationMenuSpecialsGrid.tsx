import type { LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./LocationMenuSpecialsGrid.module.css";

type LocationMenuSpecialsGridProps = {
  id: string;
  menuSpecials: LocationDetailsPageData["menuSpecials"];
};

export default function LocationMenuSpecialsGrid({ id, menuSpecials }: LocationMenuSpecialsGridProps) {
  return (
    <section id={id} className={styles.root}>
      <div className={styles.headline}>
        <p className={styles.label}>Menu & Specials</p>
        <h2 className={styles.title}>{menuSpecials.title}</h2>
      </div>
      <div className={styles.grid}>
        {menuSpecials.items.map((item) => (
          <article key={item.title} className={styles.card}>
            {item.tag ? <span className={styles.tag}>{item.tag}</span> : null}
            <h3 className={styles.itemTitle}>{item.title}</h3>
            <p className={styles.body}>{item.body}</p>
            {item.cta ? (
              <a href={item.cta.href} className={styles.cta}>
                {item.cta.label}
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
