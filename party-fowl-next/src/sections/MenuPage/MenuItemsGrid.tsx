'use client';

import Image from "next/image";

import type { MenuCategoryNavItem, MenuItemDetail, MenuMediaPanel } from "@/types/menu-page";

import styles from "./MenuItemsGrid.module.css";

type MenuItemsGridProps = {
  id?: string;
  categories: MenuCategoryNavItem[];
  items: MenuItemDetail[];
  activeCategory: string;
  mediaPanel: MenuMediaPanel;
};

const buildCategorySections = (
  categories: MenuCategoryNavItem[],
  items: MenuItemDetail[],
  activeCategory: string,
) => {
  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.categorySlugs.includes(activeCategory));

  return categories
    .map((category) => ({
      category,
      items: filteredItems.filter((item) => item.categorySlugs.includes(category.slug)),
    }))
    .filter((entry) => entry.items.length > 0);
};

export default function MenuItemsGrid({
  id,
  categories,
  items,
  activeCategory,
  mediaPanel,
}: MenuItemsGridProps) {
  const sections = buildCategorySections(categories, items, activeCategory);

  return (
    <section id={id} className={styles.layout} aria-live="polite">
      <div className={styles.columns}>
        <div className={styles.leftColumn}>
          {sections.length ? (
            sections.map(({ category, items: categoryItems }) => (
              <article key={category.id} className={styles.categoryBlock}>
                <header className={styles.categoryHeader}>
                  <p className={styles.categoryName}>{category.name}</p>
                  {category.description && (
                    <p className={styles.categoryDescription}>{category.description}</p>
                  )}
                </header>

                <div className={styles.itemStack}>
                  {categoryItems.map((item) => (
                    <div key={item.id} className={styles.itemRow}>
                      {item.image && (
                        <div className={styles.itemImage}>
                          <Image
                            src={item.image.src}
                            alt={item.image.alt}
                            fill
                            sizes="(min-width: 1024px) 140px, 80vw"
                            className={styles.itemImageMedia}
                          />
                        </div>
                      )}

                      <div className={styles.itemDetails}>
                        <div className={styles.itemMeta}>
                          <h3 className={styles.itemName}>{item.name}</h3>
                          <span className={styles.itemPrice}>{item.price}</span>
                        </div>

                        {item.description && (
                          <p className={styles.itemDescription}>{item.description}</p>
                        )}

                        <div className={styles.badgeRow}>
                          {item.spicyLevel && (
                            <span className={styles.badge}>{item.spicyLevel}</span>
                          )}
                          {item.dietaryTags?.map((tag) => (
                            <span key={tag} className={styles.badge}>
                              {tag}
                            </span>
                          ))}
                          {item.locationSpecific && (
                            <span className={`${styles.badge} ${styles.locationChip}`}>
                              Location Specific
                            </span>
                          )}
                        </div>

                        {item.locationSpecific && item.locations?.length ? (
                          <div className={styles.locations}>
                            <span className={styles.locationBadge}>available @</span>
                            <span className={styles.locationList}>{item.locations.join(", ")}</span>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))
          ) : (
            <p className={styles.emptyState}>
              That heat level is off the menu—flip the tab and we will light it back up.
            </p>
          )}
        </div>

        <aside className={styles.rightColumn}>
          <div className={styles.mediaPanel}>
            <div className={styles.mediaTexture} aria-hidden="true" />
            <div className={styles.mediaImage}>
              <Image
                src={mediaPanel.image.src}
                alt={mediaPanel.image.alt}
                fill
                sizes="(min-width: 1024px) 360px, 100vw"
                className={styles.mediaFigure}
                priority
              />
            </div>
            <div className={styles.mediaCopy}>
              {mediaPanel.accentLabel && (
                <p className={styles.mediaLabel}>{mediaPanel.accentLabel}</p>
              )}
              <p className={styles.mediaTitle}>{mediaPanel.title}</p>
              {mediaPanel.body && <p className={styles.mediaBody}>{mediaPanel.body}</p>}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
