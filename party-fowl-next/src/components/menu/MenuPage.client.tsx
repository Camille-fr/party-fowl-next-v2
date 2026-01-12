'use client';

import { useMemo, useState } from "react";

import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import BrandStripCTA from "@/sections/BrandStripCTA";
import MenuHeroIntro from "@/sections/MenuPage/MenuHeroIntro";
import MenuItemsGrid from "@/sections/MenuPage/MenuItemsGrid";
import MenuStickyNav from "@/sections/MenuPage/MenuStickyNav";
import { pageZoneClasses } from "@/lib/page-zone";
import { homeData } from "@/content/home.mock";
import type { MenuPageData } from "@/types/menu-page";

type MenuPageClientProps = {
  data: MenuPageData;
};

export default function MenuPageClient({ data }: MenuPageClientProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const sortedCategories = useMemo(
    () => [...data.stickyNav.categories].sort((a, b) => a.order - b.order),
    [data.stickyNav.categories],
  );

  return (
    <main className="relative overflow-hidden">
      <BlueBackgroundZone className={`space-y-10 ${pageZoneClasses}`}>
        <MenuHeroIntro hero={data.hero} />

        <div className="space-y-6 px-4 md:px-0">
          <MenuStickyNav
            categories={sortedCategories}
            pinnedLinks={data.stickyNav.pinnedLinks}
            activeSlug={activeCategory}
            onSelect={setActiveCategory}
          />

          <MenuItemsGrid
            id="menu-items"
            categories={sortedCategories}
            items={data.items}
            activeCategory={activeCategory}
            mediaPanel={data.mediaPanel}
          />
        </div>
      </BlueBackgroundZone>

      <BrandStripCTA content={homeData.celebrateCTA} />
    </main>
  );
}
