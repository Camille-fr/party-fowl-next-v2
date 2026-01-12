import NewsIndexPage from "@/components/news/NewsIndexPage";
import { newsData } from "@/content/news.mock";

export default function NewsRoute() {
  return <NewsIndexPage data={newsData} />;
}
