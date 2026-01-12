import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import HowItWorks from "@/sections/RewardsPage/HowItWorks";
import MemberPerks from "@/sections/RewardsPage/MemberPerks";
import RewardsCTAStrip from "@/sections/RewardsPage/RewardsCTAStrip";
import RewardsGallery from "@/sections/RewardsPage/RewardsGallery";
import RewardsHeroIntro from "@/sections/RewardsPage/RewardsHeroIntro";
import { pageZoneClasses } from "@/lib/page-zone";
import { rewardsPageData } from "@/lib/rewards/rewards.mock";

const { hero, memberPerks, howItWorks, gallery, ctaStrip } = rewardsPageData;

export default function RewardsRoute() {
  return (
    <main className="relative overflow-hidden bg-[#05070d] text-white" aria-label="Party Fowl rewards">
      <BlueBackgroundZone className={pageZoneClasses}>
        <div className="mx-auto w-full max-w-6xl space-y-16">
          <RewardsHeroIntro hero={hero} />
          <MemberPerks data={memberPerks} />
          <HowItWorks data={howItWorks} />
          <RewardsGallery data={gallery} />
          <RewardsCTAStrip data={ctaStrip} />
        </div>
      </BlueBackgroundZone>
    </main>
  );
}
