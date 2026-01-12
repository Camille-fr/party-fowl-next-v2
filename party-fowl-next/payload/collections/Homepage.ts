import type { CollectionConfig } from "payload/config";

const Homepage: CollectionConfig = {
  slug: "homepage",
  labels: {
    singular: "Homepage",
    plural: "Homepages",
  },
  fields: [
    {
      name: "heroHeadline",
      type: "text",
      required: true,
    },
    {
      name: "heroSubhead",
      type: "textarea",
    },
    {
      name: "heroImages",
      type: "array",
      fields: [
        { name: "image", type: "upload", relationTo: "media" },
        { name: "caption", type: "text" },
      ],
    },
    {
      name: "callToAction",
      type: "text",
    },
    {
      name: "celebrateCTA",
      type: "group",
      fields: [
        {
          name: "headline",
          type: "text",
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          label: "Supporting copy",
          description: "Optional line of subcopy that appears below the neon headline",
        },
        {
          name: "textureSrc",
          type: "text",
          label: "Texture Image",
          description: "Brick texture that tiles behind the CTA section",
        },
        {
          name: "videoSrc",
          type: "text",
          label: "Video Asset",
          description: "Path to the neon headline video (e.g., `/assets/home/slide-06/home_06_title.mp4`)",
        },
        {
          name: "videoPoster",
          type: "text",
          label: "Video Poster",
          description: "Fallback image displayed while the video is loading",
        },
        {
          name: "ctaPrimary",
          type: "group",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", type: "text", required: true },
            {
              name: "iconSrc",
              type: "text",
              label: "Icon path",
              description: "Optional icon shown before the label",
            },
            {
              name: "description",
              type: "textarea",
              label: "Screen reader hint",
            },
          ],
        },
        {
          name: "ctaSecondary",
          type: "group",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", type: "text", required: true },
            {
              name: "iconSrc",
              type: "text",
              label: "Icon path",
              description: "Optional icon shown before the label",
            },
            {
              name: "description",
              type: "textarea",
              label: "Screen reader hint",
            },
          ],
        },
      ],
    },
  ],
};

export default Homepage;
