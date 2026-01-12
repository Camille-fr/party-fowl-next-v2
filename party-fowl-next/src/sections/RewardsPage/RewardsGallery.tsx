import type { RewardsPageData } from "@/lib/rewards/rewards.mock";
import styles from "./RewardsGallery.module.css";

type RewardsGalleryProps = {
  data: RewardsPageData["gallery"];
};

export default function RewardsGallery({ data }: RewardsGalleryProps) {
  return (
    <section className={styles.section} aria-labelledby="rewards-gallery-title">
      <div className={styles.header}>
        <p className={styles.kicker}>Photo gallery</p>
        <h2 id="rewards-gallery-title" className={styles.title}>
          {data.headline}
        </h2>
        <p className={styles.lead}>{data.description}</p>
      </div>
      <div className={styles.grid}>
        {data.images.map((image) => (
          <figure key={image.id} className={styles.card}>
            <div className={styles.media}>
              <img src={image.src} alt={image.alt} className={styles.image} loading="lazy" />
            </div>
            {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
