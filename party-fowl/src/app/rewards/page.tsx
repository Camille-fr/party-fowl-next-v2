import RewardsPage from "@/components/rewards/RewardsPage";
import { rewardsData } from "@/content/rewards.mock";

export default function RewardsRoute() {
  return <RewardsPage data={rewardsData} />;
}
