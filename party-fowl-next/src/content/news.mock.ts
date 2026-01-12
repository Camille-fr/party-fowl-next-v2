import type { NewsPost } from "@/types/cms";

export type NewsData = {
  posts: NewsPost[];
};

export const newsData: NewsData = {
  posts: [
    {
      id: "news-1",
      slug: "new-patio",
      title: "New patio popping off",
      summary: "Rooftop seating, craft cocktails, and late-night playlists.",
      publishedAt: "2025-02-10",
      content: "Our new rooftop patio is open with heated cabanas, rotating DJs, and specialty cocktails carved for the skyline.",
    },
    {
      id: "news-2",
      slug: "menu-refresh",
      title: "Menu refresh 2025",
      summary: "Fresh sauces, shareables, and a new pastry chef.",
      publishedAt: "2025-03-01",
      content: "We added three new sauces, swapped to hand-rolled sides, and teamed up with a pastry chef for dessert flights.",
    },
  ],
};

export const newsDetailBySlug: Record<string, NewsPost> = newsData.posts.reduce(
  (acc, post) => {
    acc[post.slug] = post;
    return acc;
  },
  {} as Record<string, NewsPost>
);
