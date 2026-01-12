import Section from "@/components/ui/Section";
import type { RewardsData } from "@/content/rewards.mock";

type RewardsPageProps = {
  data: RewardsData;
};

export default function RewardsPage({ data }: RewardsPageProps) {
  return (
    <main className="space-y-8 py-12">
      <Section title={data.title} subtitle={data.pointsPerDollar}>
        <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
          {data.perks.map((perk) => (
            <li key={perk} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
              {perk}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs uppercase tracking-[0.4em] text-zinc-500">{data.note}</p>
      </Section>
    </main>
  );
}
