import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./Differentiators.module.css";

const iconMap: Record<string, JSX.Element> = {
  flame: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M12 2s5 3.5 5 8c0 3.25-2 5-3 6s-2 3-2 3-1-2-2-3-3-2.5-3-6c0-4.5 3-8 3-8z" />
    </svg>
  ),
  music: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M16 4v12a3 3 0 1 1-2-2.83V6H8a3 3 0 1 1 0-2h6V2z" />
    </svg>
  ),
  confetti: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M6 4l2 2M3 9l3-1M13 3l-1 3M17 7l2-2M21 11l-3-1M18 17l3-2M12 15l-1 3M7 18l-2 2" />
    </svg>
  ),
};

type DifferentiatorsProps = {
  data: AboutPageData["differentiators"];
};

export default function Differentiators({ data }: DifferentiatorsProps) {
  return (
    <section className={styles.section} aria-labelledby="differentiators-title">
      <div className={styles.header}>
        <p className={styles.kicker}>Our differentiators</p>
        <h2 id="differentiators-title" className={styles.title}>
          {data.title}
        </h2>
      </div>
      <div className={styles.grid}>
        {data.items.map((item) => (
          <article key={item.title} className={styles.card}>
            <div className={styles.icon}>
              {iconMap[item.icon] ?? (
                <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              )}
            </div>
            <div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardBody}>{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
