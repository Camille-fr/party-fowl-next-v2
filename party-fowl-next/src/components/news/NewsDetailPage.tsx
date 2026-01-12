import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import NewsRichText from "./components/NewsRichText";
import type { NewsPost } from "@/types/cms";
import { pageZoneClasses } from "@/lib/page-zone";

type NewsDetailPageProps = {
  post: NewsPost;
};

export default function NewsDetailPage({ post }: NewsDetailPageProps) {
  return (
    <main className="bg-[#05070d] text-white">
      <BlueBackgroundZone className={`space-y-10 ${pageZoneClasses}`}>
        <div className="mx-auto w-full max-w-6xl space-y-10">
          <header className="space-y-3 border-b border-white/15 pb-8">
            <p className="text-xs uppercase tracking-[0.5em] text-white/60">{post.publishedAt}</p>
            <h1 className="text-3xl font-semibold uppercase tracking-[0.2em] text-white sm:text-4xl">
              {post.title}
            </h1>
            <p className="text-sm text-white/70">{post.summary}</p>
          </header>
          <NewsRichText content={post.content} />
        </div>
      </BlueBackgroundZone>
    </main>
  );
}
