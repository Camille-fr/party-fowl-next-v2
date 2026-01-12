export interface SEOConfig {
  title: string;
  description: string;
  openGraph?: {
    title: string;
    description: string;
    url?: string;
  };
}

const defaults: SEOConfig = {
  title: "Party Fowl",
  description: "A fresh take on the Party Fowl experience powered by Payload and Next.js.",
};

export function buildSeo(input?: Partial<SEOConfig>): SEOConfig {
  return {
    ...defaults,
    ...input,
    openGraph: {
      ...defaults.openGraph,
      ...(input?.openGraph ?? {}),
    },
  };
}
