import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./PartyFowlStory.module.css";

const iconMap: Record<string, JSX.Element> = {
  spark: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M12 2L13.5 9H21L15 13.5l2 7L12 16l-5 4.5-2-7L3 9h7.5z" />
    </svg>
  ),
  pulse: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M3 13h4l2.5-6H15l2 8h4" />
    </svg>
  ),
  flame: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M12 2s5 3.5 5 8c0 3.25-2 5-3 6s-2 3-2 3-1-2-2-3-3-2.5-3-6c0-4.5 3-8 3-8z" />
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
      <path d="M13 2L7 12h4l-1 8 7-10h-4z" />
    </svg>
  ),
};

type PartyFowlStoryProps = {
  story: AboutPageData["story"];
};

export default function PartyFowlStory({ story }: PartyFowlStoryProps) {
  return (
    <section className={styles.section} aria-labelledby="party-fowl-story-title">
      <div className={styles.header}>
        <p className={styles.kicker}>The Party Fowl Story</p>
        <h2 id="party-fowl-story-title" className={styles.title}>
          {story.title}
        </h2>
        <p className={styles.blurb}>{story.blurb}</p>
      </div>
      <div className={styles.highlights}>
        {story.highlights.map((highlight) => (
          <article key={highlight.title} className={styles.card}>
            <div className={styles.icon}>
              {iconMap[highlight.icon] ?? (
                <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              )}
            </div>
            <div>
              <h3 className={styles.cardTitle}>{highlight.title}</h3>
              <p className={styles.cardBody}>{highlight.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
