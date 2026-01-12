import Link from "next/link";
import { routes } from "@/lib/routes";
import type { NewsPost } from "@/types/cms";

type NewsCardProps = {
  post: NewsPost;
};

export default function NewsCard({ post }: NewsCardProps) {
  return (
    <article className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">{post.publishedAt}</p>
      <h3 className="mt-3 text-xl font-semibold text-zinc-900 dark:text-zinc-50">{post.title}</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{post.summary}</p>
      <Link
        href={routes.newsDetail(post.slug)}
        className="mt-4 inline-flex text-xs uppercase tracking-[0.5em] text-fuchsia-600"
      >
        Read more
      </Link>
    </article>
  );
}
