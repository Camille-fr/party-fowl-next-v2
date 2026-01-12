'use client';

import { cn } from "@/lib/cn";

import "@/sections/HeroCarousel/HeroCarousel.module.css";

const HERO_LINE_CLASSES = ["hero-line-ashwood", "hero-line-extrabold", "hero-line-cheap"];

type AnimatedHeadlineProps = {
  lines?: string[];
  level?: "h1" | "h2" | "h3";
  className?: string;
  ariaLabel?: string;
};

export default function AnimatedHeadline({
  lines = [],
  level = "h1",
  className,
  ariaLabel,
}: AnimatedHeadlineProps) {
  const cleanedLines = lines
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (cleanedLines.length === 0) {
    return null;
  }

  const Tag = level;
  const label = ariaLabel ?? cleanedLines.join(" ");

  return (
    <Tag className={cn("hero-title-main", className)} aria-label={label}>
      {cleanedLines.map((line, index) => {
        const lineClass =
          HERO_LINE_CLASSES[index] ?? HERO_LINE_CLASSES[HERO_LINE_CLASSES.length - 1];
        return (
          <span key={`${line}-${index}`} className={cn("hero-line", lineClass)}>
            {line}
          </span>
        );
      })}
    </Tag>
  );
}
