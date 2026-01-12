import LocationDetailPage from "@/components/locations/LocationDetailPage";
import { locationDetails } from "@/content/locations.mock";

type Params = {
  params: {
    slug: string;
  };
};

export default function LocationDetailRoute({ params }: Params) {
  const detail = locationDetails[params.slug] ?? locationDetails.downtown;

  return <LocationDetailPage location={detail} />;
}
