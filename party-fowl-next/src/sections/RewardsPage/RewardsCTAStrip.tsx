import Link from "next/link";

import type { RewardsPageData } from "@/lib/rewards/rewards.mock";
import styles from "./RewardsCTAStrip.module.css";

type RewardsCTAStripProps = {
  data: RewardsPageData["ctaStrip"];
};

export default function RewardsCTAStrip({ data }: RewardsCTAStripProps) {
  return (
    <section className={styles.strip} aria-labelledby="rewards-cta-title">
      <div className={styles.content}>
        <p className={styles.badge}>Feed the Flock</p>
        <h2 id="rewards-cta-title" className={styles.headline}>
          {data.headline}
        </h2>
        <p className={styles.description}>{data.description}</p>
      </div>
      <div className={styles.actions}>
        <Link href={data.cta.href} className={styles.ctaButton}>
          {data.cta.label}
        </Link>
      </div>
    </section>
  );
}
