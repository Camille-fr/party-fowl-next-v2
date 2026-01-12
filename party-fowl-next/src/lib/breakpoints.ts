export type BreakpointGuideline = {
  name: string;
  prefix: string;
  minWidth: number;
  description: string;
};

export const breakpointGuidelines: BreakpointGuideline[] = [
  {
    name: "Mobile default",
    prefix: "base",
    minWidth: 0,
    description: "Stacked content, focus on one-column hero + CTA.",
  },
  {
    name: "md (≥768px)",
    prefix: "md",
    minWidth: 768,
    description: "Introduce multi-column grids and richer hero treatments.",
  },
  {
    name: "lg (≥1024px)",
    prefix: "lg",
    minWidth: 1024,
    description: "Add spacing, background gradients, and tertiary detail columns.",
  },
];

export const breakpointSummary =
  "Mobile-first defaults with `md:` for desktop (768px+) and `lg:` for wider views (1024px+); everything stays in one responsive component.";
