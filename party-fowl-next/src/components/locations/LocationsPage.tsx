import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import LocationCard from "./components/LocationCard";
import type { LocationsData } from "@/content/locations.mock";

type LocationsPageProps = {
  data: LocationsData;
};

export default function LocationsPage({ data }: LocationsPageProps) {
  return (
    <main className="space-y-10 py-12">
      <Container>
        <Section title={data.hero.title} subtitle={data.hero.description}>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Drop by and taste the new seasonal menu in every neighborhood.
          </p>
        </Section>
        <div className="grid gap-8 md:grid-cols-2">
          {data.locations.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      </Container>
    </main>
  );
}
