'use client';

import type { MouseEvent } from "react";

import { cn } from "@/lib/cn";
import type { MenuCategoryNavItem, MenuStickyNavLink } from "@/types/menu-page";

import styles from "./MenuStickyNav.module.css";

type MenuStickyNavProps = {
  categories: MenuCategoryNavItem[];
  pinnedLinks: MenuStickyNavLink[];
  activeSlug: string;
  onSelect: (slug: string) => void;
};

export default function MenuStickyNav({
  categories,
  pinnedLinks,
  activeSlug,
  onSelect,
}: MenuStickyNavProps) {
  const handleClick = (slug: string) => (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    onSelect(slug);
  };

  return (
    <div className={styles.navWrapper} role="tablist" aria-label="Menu categories">
      <div className={styles.scroll}>
        <button
          type="button"
          className={cn(styles.pill, activeSlug === "all" && styles.active)}
          onClick={handleClick("all")}
          aria-pressed={activeSlug === "all"}
        >
          All
        </button>

        {pinnedLinks.map((link) => (
          <button
            key={`pinned-${link.slug}`}
            type="button"
            className={cn(styles.pill, activeSlug === link.slug && styles.active)}
            onClick={handleClick(link.slug)}
            aria-pressed={activeSlug === link.slug}
          >
            {link.label}
          </button>
        ))}

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={cn(styles.pill, activeSlug === category.slug && styles.active)}
            onClick={handleClick(category.slug)}
            aria-pressed={activeSlug === category.slug}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
