import LocationHours from "./LocationHours";
import LocationMap from "./LocationMap";
import type { LocationEntry } from "@/types/cms";

const fallbackHighlights = [
  "Local pride pulses through every playlist.",
  "Late-night pours keep the neon simmering.",
  "Editorially structured details for every visit.",
];

type LocationInfoSectionProps = {
  location: LocationEntry;
};

export default function LocationInfoSection({ location }: LocationInfoSectionProps) {
  const highlights = location.infoHighlights?.length ? location.infoHighlights : fallbackHighlights;

  return (
    <section id="details" className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-0">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">Local detail</p>
        <h2 className="text-3xl font-semibold uppercase text-white sm:text-4xl">
          Local pride, nightlife energy
        </h2>
        <p className="text-sm text-zinc-400">{location.description}</p>
        {location.vibe && (
          <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
            Vibe: <span className="text-white">{location.vibe}</span>
          </p>
        )}
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-6">
          <ul className="space-y-4">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex gap-4 text-sm text-white/80">
                <span className="mt-1 h-2 w-2 rounded-full bg-fuchsia-500" aria-hidden />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <LocationHours
            hours={location.hours}
            phone={location.phone}
            title="Hours & contact"
            className="bg-zinc-950/80 border-white/15 text-white shadow-[0_20px_45px_rgba(0,0,0,0.8)]"
          />
          <div className="rounded-3xl border border-white/10 bg-zinc-950/60 p-4">
            <LocationMap location={location} className="h-56 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
