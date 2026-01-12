import type { CollectionConfig } from "payload/config";

const Post: CollectionConfig = {
  slug: "posts",
  labels: {
    singular: "Post",
    plural: "Posts",
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true },
    { name: "summary", type: "textarea" },
    { name: "publishedAt", type: "date" },
    { name: "content", type: "richText" },
  ],
};

export default Post;
