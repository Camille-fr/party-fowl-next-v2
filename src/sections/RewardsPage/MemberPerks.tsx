import { cn } from "@/lib/cn";
import type { MemberPerksBlock } from "@/lib/rewards/rewards.mock";

import styles from "./MemberPerks.module.css";

type MemberPerksProps = {
  data: MemberPerksBlock;
};

export default function MemberPerks({ data }: MemberPerksProps) {
  return (
    <section id="member-perks" className={styles.perks} aria-labelledby="member-perks-title">
      <div className={styles.header}>
        <p className={styles.kicker}>{data.title}</p>
        {data.description && <p className={styles.lead}>{data.description}</p>}
      </div>
      <div className={styles.grid}>
        {data.perks.map((perk) => (
          <article
            key={perk.title}
            className={cn(styles.card, perk.highlight && styles.highlight)}
          >
            {perk.icon && <span className={styles.icon}>{perk.icon}</span>}
            <h3 className={styles.cardTitle}>{perk.title}</h3>
            <p className={styles.cardBody}>{perk.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
