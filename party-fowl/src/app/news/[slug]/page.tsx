import NewsDetailPage from "@/components/news/NewsDetailPage";
import { newsData, newsDetailBySlug } from "@/content/news.mock";

type Params = {
  params: {
    slug: string;
  };
};

export default function NewsDetailRoute({ params }: Params) {
  const post = newsDetailBySlug[params.slug] ?? newsData.posts[0];

  return <NewsDetailPage post={post} />;
}
