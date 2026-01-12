import NewsDetailPage from "@/components/news/NewsDetailPage";
import { newsData, newsDetailBySlug } from "@/content/news.mock";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function NewsDetailRoute({ params }: Params) {
  const { slug } = await params;
  const post = newsDetailBySlug[slug] ?? newsData.posts[0];

  return <NewsDetailPage post={post} />;
}
