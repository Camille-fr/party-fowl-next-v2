import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./HotChickenExplainer.module.css";

type HotChickenExplainerProps = {
  data: AboutPageData["hotChicken"];
};

export default function HotChickenExplainer({ data }: HotChickenExplainerProps) {
  const maxHeat = data.spiceScale.levels.reduce((max, level) => Math.max(max, level.heat), 5);

  return (
    <section className={styles.section} aria-labelledby="hot-chicken-title">
      <div className={styles.header}>
        <p className={styles.kicker}>What is Nashville hot chicken?</p>
        <h2 id="hot-chicken-title" className={styles.title}>
          {data.title}
        </h2>
        <p className={styles.body}>{data.body}</p>
      </div>
      <div className={styles.scale} role="list" aria-label="Hot chicken spice scale">
        {data.spiceScale.levels.map((level) => {
          const isActive = level.heat === data.spiceScale.defaultSelected;
          const width = Math.min(100, (level.heat / maxHeat) * 100);

          return (
            <article
              key={level.label}
              className={`${styles.level} ${isActive ? styles.active : ""}`}
              role="listitem"
            >
              <div className={styles.bar} aria-hidden="true">
                <div className={styles.barFill} style={{ width: `${width}%` }} />
              </div>
              <p className={styles.levelLabel}>{level.label}</p>
              <p className={styles.levelNote}>{level.note}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
