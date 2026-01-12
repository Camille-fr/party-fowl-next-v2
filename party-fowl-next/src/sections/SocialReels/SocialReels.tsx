import ReelsSection from "./ReelsSection";
import type { HomeSlide02 } from "@/content/home.mock";

type SocialReelsProps = {
  data?: HomeSlide02;
};

export default function SocialReels({ data }: SocialReelsProps) {
  if (!data?.items?.length) {
    return null;
  }
  return <ReelsSection data={data} />;
}
