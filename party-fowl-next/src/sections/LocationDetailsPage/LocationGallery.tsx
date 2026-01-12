import Image from "next/image";

import type { LocationDetailsPageData } from "@/lib/locations/locations.mock";

import styles from "./LocationGallery.module.css";

type LocationGalleryProps = {
  id: string;
  gallery: LocationDetailsPageData["gallery"];
};

export default function LocationGallery({ id, gallery }: LocationGalleryProps) {
  return (
    <section id={id} className={styles.root}>
      <div className={styles.header}>
        <p className={styles.label}>Photo Gallery</p>
        <h2 className={styles.title}>{gallery.title}</h2>
      </div>
      <div className={styles.grid}>
        {gallery.items.map((item) => (
          <figure key={item.src} className={styles.tile}>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className={styles.image}
              sizes="(min-width: 1024px) 30vw, 90vw"
              priority
            />
            {item.caption ? <figcaption className={styles.caption}>{item.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </section>
  );
}
