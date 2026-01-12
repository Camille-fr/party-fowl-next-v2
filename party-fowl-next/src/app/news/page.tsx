'use client';

import { useState } from "react";

import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import NewsCTAStrip from "@/sections/NewsPage/NewsCTAStrip";
import NewsCategoryBar from "@/sections/NewsPage/NewsCategoryBar";
import NewsHeroIntro from "@/sections/NewsPage/NewsHeroIntro";
import NewsItemsGrid from "@/sections/NewsPage/NewsItemsGrid";
import { pageZoneClasses } from "@/lib/page-zone";
import { newsPageData } from "@/lib/news/news.mock";

const { hero, categories, items, ctaStrip } = newsPageData;

export default function NewsRoute() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <main
      className="relative overflow-hidden bg-[#05070d] text-white"
      aria-label="Party Fowl news and dispatches"
    >
      <BlueBackgroundZone className={`space-y-12 ${pageZoneClasses}`}>
        <div className="mx-auto w-full max-w-6xl space-y-12">
          <NewsHeroIntro hero={hero} />
          <NewsCategoryBar
            categories={categories}
            activeSlug={activeCategory}
            onSelect={setActiveCategory}
            controlsId="news-items-grid"
          />
          <NewsItemsGrid
            id="news-items-grid"
            categories={categories}
            items={items}
            activeCategory={activeCategory}
          />
          <NewsCTAStrip strip={ctaStrip} />
        </div>
      </BlueBackgroundZone>
    </main>
  );
}
