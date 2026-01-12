import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import type { HomeNewsUpdate } from "@/content/home.mock";

type LatestNewsProps = {
  news: HomeNewsUpdate[];
};

export default function LatestNews({ news }: LatestNewsProps) {
  return (
    <Section title="Latest from the coop" subtitle="What’s flipping around town">
      <div className="grid gap-4 md:grid-cols-2">
        {news.map((item) => (
          <Card key={item.title} title={item.title} className="border-zinc-200 dark:border-zinc-800">
            <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">{item.date}</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{item.excerpt}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
