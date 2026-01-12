import type { RewardsPageData } from "@/lib/rewards/rewards.mock";
import styles from "./HowItWorks.module.css";

type HowItWorksProps = {
  data: RewardsPageData["howItWorks"];
};

export default function HowItWorks({ data }: HowItWorksProps) {
  return (
    <section className={styles.section} aria-labelledby="how-it-works-title">
      <div className={styles.header}>
        <p className={styles.kicker}>How it works</p>
        <h2 id="how-it-works-title" className={styles.title}>
          {data.headline}
        </h2>
        <p className={styles.lead}>{data.lead}</p>
      </div>
      <div className={styles.steps}>
        {data.steps.map((step) => (
          <article key={`${step.order}-${step.title}`} className={styles.stepCard}>
            <div className={styles.stepNumber}>
              <span>{String(step.order).padStart(2, "0")}</span>
            </div>
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
