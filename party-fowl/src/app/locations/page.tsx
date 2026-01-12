import LocationsPage from "@/components/locations/LocationsPage";
import { locationsData } from "@/content/locations.mock";

export default function LocationsRoute() {
  return <LocationsPage data={locationsData} />;
}
