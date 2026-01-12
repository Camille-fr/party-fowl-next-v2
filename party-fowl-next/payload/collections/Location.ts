import type { CollectionConfig } from "payload/config";

const Location: CollectionConfig = {
  slug: "locations",
  labels: {
    singular: "Location",
    plural: "Locations",
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true },
    { name: "address", type: "text" },
    { name: "city", type: "text" },
    { name: "state", type: "text" },
    { name: "zip", type: "text" },
    {
      name: "hours",
      type: "array",
      fields: [{ name: "label", type: "text" }, { name: "value", type: "text" }],
    },
  ],
};

export default Location;
