import type { CollectionConfig } from "payload/config";

const Global: CollectionConfig = {
  slug: "global",
  labels: {
    singular: "Global",
    plural: "Globals",
  },
  fields: [
    { name: "siteTitle", type: "text" },
    { name: "tagline", type: "text" },
    {
      name: "socialLinks",
      type: "array",
      fields: [{ name: "label", type: "text" }, { name: "url", type: "text" }],
    },
  ],
};

export default Global;
