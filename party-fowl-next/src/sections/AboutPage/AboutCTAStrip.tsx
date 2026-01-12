import Button from "@/components/ui/Button";
import type { AboutPageData } from "@/lib/about/about.mock";
import styles from "./AboutCTAStrip.module.css";

type AboutCTAStripProps = {
  data: AboutPageData["ctaStrip"];
};

export default function AboutCTAStrip({ data }: AboutCTAStripProps) {
  return (
    <section className={styles.section} aria-labelledby="about-cta-title">
      <div className={styles.content}>
        <h2 id="about-cta-title" className={styles.headline}>
          {data.headline}
        </h2>
        <div className={styles.actions}>
          {data.buttons.map((button) => (
            <Button key={button.label} href={button.href} variant={button.variant ?? "primary"}>
              {button.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
