import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./MeetCoop.module.css";

type MeetCoopProps = {
  data: AboutPageData["mascot"];
};

export default function MeetCoop({ data }: MeetCoopProps) {
  return (
    <section className={styles.section} aria-labelledby="meet-coop-title">
      <div className={styles.mediaWrapper} aria-hidden="true">
        {data.media && (
          <div className={styles.mediaShell}>
            <img src={data.media.url} alt={data.media.alt} className={styles.image} loading="lazy" />
            <div className={styles.rim} />
          </div>
        )}
      </div>
      <div className={styles.copy}>
        <p className={styles.kicker}>Meet Coop</p>
        <h2 id="meet-coop-title" className={styles.title}>
          {data.title}
        </h2>
        <p className={styles.tagline}>{data.tagline}</p>
        <p className={styles.body}>{data.body}</p>
      </div>
    </section>
  );
}
