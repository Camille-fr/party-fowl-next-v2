import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import LocationHero from "./components/LocationHero";
import LocationStickyNav from "./components/LocationStickyNav";
import LocationInfoSection from "./components/LocationInfoSection";
import LocationMenuSpecials from "./components/LocationMenuSpecials";
import LocationGallery from "./components/LocationGallery";
import LocationClosingCta from "./components/LocationClosingCta";
import type { LocationEntry } from "@/types/cms";
import { pageZoneClasses } from "@/lib/page-zone";

type LocationDetailPageProps = {
  location: LocationEntry;
};

export default function LocationDetailPage({ location }: LocationDetailPageProps) {
  return (
    <main className="bg-[#05070d] text-white">
      <BlueBackgroundZone className={`space-y-10 ${pageZoneClasses}`}>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          <LocationHero location={location} />
          <LocationStickyNav links={location.navLinks} />
          <div className="space-y-16">
            <LocationInfoSection location={location} />
            <LocationMenuSpecials location={location} />
            <LocationGallery location={location} />
            <LocationClosingCta location={location} />
          </div>
        </div>
      </BlueBackgroundZone>
    </main>
  );
}
