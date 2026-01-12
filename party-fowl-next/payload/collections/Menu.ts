import type { CollectionConfig } from "payload/config";

const Menu: CollectionConfig = {
  slug: "menu",
  labels: {
    singular: "Menu",
    plural: "Menus",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
        { name: "price", type: "text" },
      ],
    },
  ],
};

export default Menu;
