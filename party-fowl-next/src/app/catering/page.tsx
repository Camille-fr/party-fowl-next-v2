import CateringPage from "@/sections/CateringPage/CateringPage";
import { cateringPageData } from "@/lib/catering/catering.mock";

export default function CateringRoute() {
  return <CateringPage data={cateringPageData} />;
}
