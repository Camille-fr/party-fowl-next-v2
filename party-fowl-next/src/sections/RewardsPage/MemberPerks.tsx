import type { RewardsPageData } from "@/lib/rewards/rewards.mock";
import styles from "./MemberPerks.module.css";

type MemberPerksProps = {
  data: RewardsPageData["memberPerks"];
};

export default function MemberPerks({ data }: MemberPerksProps) {
  return (
    <section className={styles.section} aria-labelledby="member-perks-title">
      <div className={styles.header}>
        <p className={styles.kicker}>Member perks</p>
        <h2 id="member-perks-title" className={styles.title}>
          {data.title}
        </h2>
        <p className={styles.description}>{data.description}</p>
      </div>
      <div className={styles.grid}>
        {data.perks.map((perk) => (
          <article key={perk.id} className={styles.card}>
            {perk.icon && (
              <span className={styles.symbol} aria-hidden="true">
                {perk.icon}
              </span>
            )}
            <h3 className={styles.cardTitle}>{perk.title}</h3>
            <p className={styles.cardDescription}>{perk.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
