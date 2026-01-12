import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import type { AboutPageData } from "@/lib/about/about.mock";
import { pageZoneClasses } from "@/lib/page-zone";
import AboutCTAStrip from "./AboutCTAStrip";
import AboutGallery from "./AboutGallery";
import AboutHeroIntro from "./AboutHeroIntro";
import Differentiators from "./Differentiators";
import HotChickenExplainer from "./HotChickenExplainer";
import MeetCoop from "./MeetCoop";
import PartyFowlStory from "./PartyFowlStory";
import WhereWereHeaded from "./WhereWereHeaded";
import ZeroChillVibe from "./ZeroChillVibe";

type AboutPageProps = {
  data: AboutPageData;
};

export default function AboutPage({ data }: AboutPageProps) {
  return (
    <main className="bg-[#010915] text-white">
      <BlueBackgroundZone className={pageZoneClasses}>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 sm:gap-14 md:gap-16">
          <AboutHeroIntro hero={data.hero} />
          <PartyFowlStory story={data.story} />
          <Differentiators data={data.differentiators} />
          <HotChickenExplainer data={data.hotChicken} />
          <ZeroChillVibe data={data.vibe} />
          <MeetCoop data={data.mascot} />
          <WhereWereHeaded data={data.headed} />
          <AboutGallery data={data.gallery} />
          <AboutCTAStrip data={data.ctaStrip} />
        </div>
      </BlueBackgroundZone>
    </main>
  );
}
