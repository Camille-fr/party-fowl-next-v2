import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import type { CateringPageData } from "@/lib/catering/catering.mock";
import BookPartyForm from "@/sections/CateringPage/BookPartyForm";
import CateringHeroIntro from "@/sections/CateringPage/CateringHeroIntro";
import CateringPackagesGrid from "@/sections/CateringPage/CateringPackagesGrid";
import CateringStickyNav from "@/sections/CateringPage/CateringStickyNav";
import PickupCateringSection from "@/sections/CateringPage/PickupCateringSection";
import PrivateEventSection from "@/sections/CateringPage/PrivateEventSection";
import { pageZoneClasses } from "@/lib/page-zone";

type CateringPageProps = {
  data: CateringPageData;
};

const sectionGroupSpacing = "space-y-10 lg:space-y-12";

export default function CateringPage({ data }: CateringPageProps) {
  return (
    <main className="bg-[#010915] text-white">
      <BlueBackgroundZone className={`space-y-10 ${pageZoneClasses}`}>
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:gap-12">
          <CateringHeroIntro hero={data.hero} />
          <CateringStickyNav tabs={data.tabs} />
          <div className={sectionGroupSpacing}>
            <CateringPackagesGrid packages={data.packages} anchorId="catering-menu" />
            <PickupCateringSection section={data.pickupSection} anchorId="pickup-catering" />
            <PrivateEventSection section={data.privateEventSection} anchorId="private-event" />
          </div>
        </div>
      </BlueBackgroundZone>
      <div className="mx-auto mt-10 w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-10">
        <BookPartyForm form={data.form} anchorId="book-party" />
      </div>
    </main>
  );
}
