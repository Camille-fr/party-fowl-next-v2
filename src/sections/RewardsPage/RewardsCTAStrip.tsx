import Button from "@/components/ui/Button";
import type { RewardsCTAStrip } from "@/lib/rewards/rewards.mock";

import styles from "./RewardsCTAStrip.module.css";

type RewardsCTAStripProps = {
  data: RewardsCTAStrip;
};

export default function RewardsCTAStrip({ data }: RewardsCTAStripProps) {
  return (
    <section id="join" className={styles.strip} aria-labelledby="rewards-cta-title">
      <div>
        <p id="rewards-cta-title" className={styles.headline}>
          {data.headline}
        </p>
        {data.body && <p className={styles.body}>{data.body}</p>}
      </div>
      <Button href={data.cta.href} variant={data.cta.variant ?? "primary"} className={styles.button}>
        {data.cta.label}
      </Button>
    </section>
  );
}
