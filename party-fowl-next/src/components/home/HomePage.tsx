import Link from "next/link";

import HeroCarousel from "@/sections/HeroCarousel";
import SocialReels from "@/sections/SocialReels";
import MenuCarousel from "@/sections/MenuCarousel";
import LatestFeed from "@/sections/LatestFeed";
import BrandStripCTA from "@/sections/BrandStripCTA";
import ContactSection from "@/sections/ContactForm";
import CateringCTA from "@/sections/CateringCTA";
import { routes } from "@/lib/routes";
import type { HomeData } from "@/content/home.mock";
import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";

type HomePageProps = {
  data: HomeData;
};

export default function HomePage({ data }: HomePageProps) {
  const heroSlides = data.hero?.slides ?? [];
  const slide02 = data.slide02;
  const menuHighlights = data.menuHighlights ?? [];
  const cateringPromo = data.cateringPromo;
  const whatsHot = data.whatsHot;
  const celebrateCTA = data.celebrateCTA;
  return (
    <>
      <main className="bg-[#05070d] text-white" aria-label="Party Fowl homepage">
        <HeroCarousel slides={heroSlides} />
        <BlueBackgroundZone>
          <SocialReels data={slide02} />
          <MenuCarousel highlights={menuHighlights} />
          <CateringCTA promo={cateringPromo} />
          <LatestFeed payload={whatsHot} />
        </BlueBackgroundZone>
        <BrandStripCTA content={celebrateCTA} />
        <ContactSection data={data.footer} />
      </main>

      <div className="legacy-mobile-dock" aria-label="Quick actions on mobile">
        <div className="legacy-mobile-dock__inner">
          <Link
            href={routes.locations}
            className="legacy-mobile-dock__action legacy-mobile-dock__action--locations"
          >
            <span className="legacy-mobile-dock__icon" aria-hidden="true" />
            <span className="legacy-mobile-dock__label">Locations</span>
          </Link>
          <Link
            href={routes.orderNow}
            className="legacy-mobile-dock__action legacy-mobile-dock__action--order"
          >
            <span className="legacy-mobile-dock__icon" aria-hidden="true" />
            <span className="legacy-mobile-dock__label">Order Now</span>
          </Link>
        </div>
      </div>
    </>
  );
}
