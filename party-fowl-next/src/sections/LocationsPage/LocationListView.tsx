'use client';

import { cn } from "@/lib/cn";
import type { Location } from "@/lib/locations/locations.mock";

import AnimatedHeadline from "./AnimatedHeadline";
import LocationCard from "./LocationCard";
import styles from "./LocationListView.module.css";

type LocationListViewProps = {
  locations: Location[];
  selectedLocationId?: string;
  onSelectLocation: (id: string) => void;
  className?: string;
};

export default function LocationListView({
  locations,
  selectedLocationId,
  onSelectLocation,
  className,
}: LocationListViewProps) {
  if (locations.length === 0) {
    return (
      <section className={cn(styles.root, className)} aria-label="Location list">
        <AnimatedHeadline lines={["NO", "LOCATIONS"]} level="h2" className={styles.title} />
        <p className={styles.emptyMessage}>No locations match yet—expand your search.</p>
      </section>
    );
  }

  return (
    <section className={cn(styles.root, className)} aria-label="Location list">
      <div className={styles.header}>
        <AnimatedHeadline lines={["ALL", "LOCATIONS"]} level="h2" className={styles.title} />
        <p className={styles.subhead}>Tap a location to highlight it, then order pickup, DoorDash, or call.</p>
      </div>
      <div className={styles.listGrid}>
        {locations.map((location) => (
          <LocationCard
            key={location.id}
            location={location}
            selected={selectedLocationId === location.id}
            onSelect={() => onSelectLocation(location.id)}
          />
        ))}
      </div>
    </section>
  );
}
