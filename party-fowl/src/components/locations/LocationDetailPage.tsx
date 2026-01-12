import Section from "@/components/ui/Section";
import LocationHours from "./components/LocationHours";
import LocationMap from "./components/LocationMap";
import type { LocationEntry } from "@/types/cms";

type LocationDetailPageProps = {
  location: LocationEntry;
};

export default function LocationDetailPage({ location }: LocationDetailPageProps) {
  return (
    <main className="space-y-10 py-12">
      <Section
        title={location.name}
        subtitle={`${location.address}, ${location.city}, ${location.state} ${location.zip}`}
      >
        <p className="text-sm text-zinc-600 dark:text-zinc-300">{location.description}</p>
      </Section>
      <div className="relative h-72">
        <LocationMap location={location} />
      </div>
      <LocationHours hours={location.hours} phone={location.phone} />
    </main>
  );
}
