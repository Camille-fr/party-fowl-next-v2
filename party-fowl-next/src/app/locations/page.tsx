import { LocationsPage } from "@/sections/LocationsPage";
import { locationsPageData } from "@/lib/locations/locations.mock";

export const metadata = {
  title: "Locations | Party Fowl",
  description: "Explore every Party Fowl coop with the interactive finder and curated neon map experience.",
};

export default function LocationsRoute() {
  return (
    <main className="bg-[#030615] text-white">
      <LocationsPage data={locationsPageData} />
    </main>
  );
}
