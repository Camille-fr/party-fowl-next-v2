import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import Container from "@/components/ui/Container";
import {
  AboutLocationSection,
  LocationDetailsCTAStrip,
  LocationDetailsHero,
  LocationDetailsStickyNav,
  LocationGallery,
  LocationInfoSection,
  LocationMenuSpecialsGrid,
} from "@/sections/LocationDetailsPage";
import { locationDetailsPageData, locationsPageData } from "@/lib/locations/locations.mock";
import { pageZoneClasses } from "@/lib/page-zone";

type Params = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const location = locationsPageData.locations.find((loc) => loc.slug === params.slug);
  if (!location) {
    return {
      title: "Location details | Party Fowl",
      description: "Discover every Party Fowl coop and its neon-forward experience.",
    };
  }

  return {
    title: `${location.name} | Party Fowl`,
    description: `Discover hours, menu specials, and experiences at ${location.name}.`,
  };
}

export default function LocationDetailRoute({ params }: Params) {
  const location = locationsPageData.locations.find((loc) => loc.slug === params.slug);
  if (!location) {
    notFound();
  }

  const detail = locationDetailsPageData[params.slug];
  if (!detail) {
    notFound();
  }

  return (
    <main className="bg-[#020614] text-white">
      <BlueBackgroundZone className={`space-y-10 ${pageZoneClasses}`}>
        <Container className="space-y-10">
          <LocationDetailsHero location={location} hero={detail.hero} />
          <LocationDetailsStickyNav tabs={detail.stickyTabs} />
        </Container>
      </BlueBackgroundZone>

      <div className="bg-[#010310]">
        <Container className="space-y-16 py-16">
          <LocationInfoSection id="location-info" info={detail.info} />
          <LocationMenuSpecialsGrid id="menu-specials" menuSpecials={detail.menuSpecials} />
          <AboutLocationSection id="about-location" about={detail.about} location={location} />
          <LocationGallery id="gallery" gallery={detail.gallery} />
        </Container>
      </div>

      <div className="bg-[#050b1d] py-12">
        <Container>
          <LocationDetailsCTAStrip ctaStrip={detail.ctaStrip} />
        </Container>
      </div>
    </main>
  );
}
