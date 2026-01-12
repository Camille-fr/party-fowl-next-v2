import Image from "next/image";

import type { RewardsGalleryBlock } from "@/lib/rewards/rewards.mock";

import styles from "./RewardsGallery.module.css";

type RewardsGalleryProps = {
  data: RewardsGalleryBlock;
};

export default function RewardsGallery({ data }: RewardsGalleryProps) {
  return (
    <section id="gallery" className={styles.gallery} aria-labelledby="gallery-title">
      <div className={styles.header}>
        <p className={styles.kicker}>{data.headline}</p>
        {data.description && <p className={styles.lead}>{data.description}</p>}
      </div>
      <div className={styles.grid}>
        {data.images.map((image) => (
          <figure key={image.src} className={styles.card}>
            <div className={styles.media}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover"
                priority={false}
              />
            </div>
            {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
