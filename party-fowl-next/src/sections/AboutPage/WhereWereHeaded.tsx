import Button from "@/components/ui/Button";
import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./WhereWereHeaded.module.css";

type WhereWereHeadedProps = {
  data: AboutPageData["headed"];
};

export default function WhereWereHeaded({ data }: WhereWereHeadedProps) {
  return (
    <section className={styles.section} aria-labelledby="where-headed-title">
      <div className={styles.copy}>
        <p className={styles.kicker}>Where we’re headed</p>
        <h2 id="where-headed-title" className={styles.title}>
          {data.title}
        </h2>
        <p className={styles.body}>{data.body}</p>
        <p className={styles.teaser}>{data.teaser}</p>
        <Button variant="secondary" href={data.cta.href} className={styles.button}>
          {data.cta.label}
        </Button>
      </div>
      {data.mapTeaser && (
        <div className={styles.mapBlock}>
          <div className={styles.mapImage} aria-hidden="true">
            <img src={data.mapTeaser.url} alt={data.mapTeaser.alt} loading="lazy" />
          </div>
          <p className={styles.mapLabel}>Flying to college towns near you</p>
        </div>
      )}
    </section>
  );
}
