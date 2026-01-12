import type { HowItWorksBlock } from "@/lib/rewards/rewards.mock";

import styles from "./HowItWorks.module.css";

type HowItWorksProps = {
  data: HowItWorksBlock;
};

export default function HowItWorks({ data }: HowItWorksProps) {
  return (
    <section id="how-it-works" className={styles.howItWorks} aria-labelledby="how-it-works-title">
      <div className={styles.header}>
        <p className={styles.kicker}>{data.headline}</p>
        {data.lead && <p className={styles.lead}>{data.lead}</p>}
      </div>
      <div className={styles.steps}>
        {data.steps.map((step) => (
          <article key={step.title} className={styles.step}>
            <span className={styles.icon} aria-hidden="true">
              {step.icon}
            </span>
            <div>
              <p className={styles.stepLabel}>Step {step.order}</p>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
