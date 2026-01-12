import Section from "@/components/ui/Section";
import NewsRichText from "./components/NewsRichText";
import type { NewsPost } from "@/types/cms";

type NewsDetailPageProps = {
  post: NewsPost;
};

export default function NewsDetailPage({ post }: NewsDetailPageProps) {
  return (
    <main className="space-y-10 py-12">
      <Section title={post.title} subtitle={post.publishedAt}>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">{post.summary}</p>
      </Section>
      <NewsRichText content={post.content} />
    </main>
  );
}
