import CateringPage from "@/components/catering/CateringPage";
import { cateringData } from "@/content/catering.mock";

export default function CateringRoute() {
  return <CateringPage data={cateringData} />;
}
