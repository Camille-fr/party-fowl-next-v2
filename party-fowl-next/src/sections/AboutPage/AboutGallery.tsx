import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./AboutGallery.module.css";

type AboutGalleryProps = {
  data: AboutPageData["gallery"];
};

export default function AboutGallery({ data }: AboutGalleryProps) {
  return (
    <section className={styles.section} aria-labelledby="about-gallery-title">
      <div className={styles.header}>
        <h2 id="about-gallery-title" className={styles.title}>
          {data.title}
        </h2>
      </div>
      <div className={styles.grid}>
        {data.items.map((item) => (
          <figure key={item.src} className={styles.card}>
            <div className={styles.media}>
              <img src={item.src} alt={item.alt} className={styles.image} loading="lazy" decoding="async" />
            </div>
            {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
