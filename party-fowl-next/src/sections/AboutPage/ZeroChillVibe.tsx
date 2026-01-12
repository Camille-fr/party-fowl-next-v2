import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./ZeroChillVibe.module.css";

type ZeroChillVibeProps = {
  data: AboutPageData["vibe"];
};

export default function ZeroChillVibe({ data }: ZeroChillVibeProps) {
  return (
    <section className={styles.section} aria-labelledby="zero-chill-title">
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.content}>
        <div className={styles.header}>
          <p className={styles.kicker}>Our vibe</p>
          <h2 id="zero-chill-title" className={styles.title}>
            {data.title}
          </h2>
          <p className={styles.body}>{data.body}</p>
        </div>
        {data.bullets && (
          <ul className={styles.bullets}>
            {data.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}
        {data.textureNotes && <p className={styles.texture}>{data.textureNotes}</p>}
      </div>
    </section>
  );
}
