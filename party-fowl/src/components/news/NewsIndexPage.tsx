import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import NewsCard from "./components/NewsCard";
import type { NewsData } from "@/content/news.mock";

type NewsIndexPageProps = {
  data: NewsData;
};

export default function NewsIndexPage({ data }: NewsIndexPageProps) {
  return (
    <main className="space-y-8 py-12">
      <Container>
        <Section title="News & updates" subtitle="Stories from the coop">
          <div className="grid gap-6 md:grid-cols-2">
            {data.posts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        </Section>
      </Container>
    </main>
  );
}
