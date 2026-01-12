'use client';

import { cn } from "@/lib/cn";
import type { Location, LocationsPageData } from "@/lib/locations/locations.mock";

import AnimatedHeadline from "./AnimatedHeadline";
import LocationCard from "./LocationCard";
import styles from "./LocationsFinder.module.css";

type MapPosition = {
  x: number;
  y: number;
};

type LocationsFinderProps = {
  headline: string;
  headlineLines?: string[];
  subhead?: string;
  filter: LocationsPageData["filter"];
  cityQuery: string;
  zipQuery: string;
  onCityChange: (value: string) => void;
  onZipChange: (value: string) => void;
  onClearFilters: () => void;
  onUseMyLocation: () => void;
  onSelectLocation: (id: string) => void;
  isLocating: boolean;
  locationMessage?: string | null;
  filteredLocations: Location[];
  selectedLocationId?: string;
  selectedLocation?: Location;
  mapPositions: Record<string, MapPosition>;
  className?: string;
};

export default function LocationsFinder({
  headline,
  headlineLines,
  subhead,
  filter,
  cityQuery,
  zipQuery,
  onCityChange,
  onZipChange,
  onClearFilters,
  onUseMyLocation,
  onSelectLocation,
  isLocating,
  locationMessage,
  filteredLocations,
  selectedLocationId,
  selectedLocation,
  mapPositions,
  className,
}: LocationsFinderProps) {
  const heroLines = headlineLines?.length ? headlineLines : [headline];
  const resultLabel = `${filteredLocations.length} location${filteredLocations.length === 1 ? "" : "s"}`;
  const statusLabel =
    locationMessage ??
    (filteredLocations.length ? `${filteredLocations.length} location${filteredLocations.length === 1 ? "" : "s"} ready` : "No locations match—broaden the search.");

  return (
    <div className={cn(styles.finder, className)}>
      <div className={styles.hero}>
        <AnimatedHeadline lines={heroLines} level="h1" className={styles.heroTitle} />
        {subhead ? <p className={styles.subhead}>{subhead}</p> : null}
      </div>

      <div className={styles.filterRow}>
        <div className={styles.fieldGroup}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>City</span>
            <input
              type="search"
              className={styles.input}
              placeholder={filter.placeholderCity}
              value={cityQuery}
              onChange={(event) => onCityChange(event.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>ZIP</span>
            <input
              type="search"
              className={styles.input}
              placeholder={filter.placeholderZip}
              value={zipQuery}
              onChange={(event) => onZipChange(event.target.value)}
            />
          </label>
        </div>
        <div className={styles.filterActions}>
          <div className={styles.controlRow}>
            <button
              type="button"
              className={cn(styles.controlButton, styles.primaryControl)}
              onClick={onUseMyLocation}
              disabled={isLocating}
            >
              {isLocating ? "Locating..." : filter.useMyLocationLabel}
            </button>
            <button
              type="button"
              className={cn(styles.controlButton, styles.secondaryControl)}
              onClick={onClearFilters}
            >
              {filter.clearLabel}
            </button>
          </div>
          <p className={styles.statusLine} aria-live="polite" aria-atomic="true">
            {statusLabel}
          </p>
        </div>
      </div>

      <div className={styles.mapPanel}>
        <div className={styles.mapHeader}>
          <span className={styles.mapLabel}>Map & Location Finder</span>
          <span className={styles.mapCount}>{resultLabel}</span>
        </div>
        <div className={styles.mapCanvas} aria-label="Abstract location map">
          <div className={styles.mapBackdrop} aria-hidden="true" />
          {filteredLocations.map((location) => {
            const position = mapPositions[location.id];
            if (!position) {
              return null;
            }

            return (
              <button
                key={location.id}
                type="button"
                className={cn(styles.pin, selectedLocationId === location.id ? styles.pinActive : null)}
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                onClick={() => onSelectLocation(location.id)}
                aria-label={`Select ${location.name}`}
                aria-pressed={selectedLocationId === location.id}
              />
            );
          })}
          {filteredLocations.length === 0 ? (
            <div className={styles.emptyState}>
              <span>Expand your search to reveal every coop.</span>
            </div>
          ) : null}
        </div>
        <div className={styles.mapPopover} aria-live="polite">
          {selectedLocation ? (
            <LocationCard location={selectedLocation} variant="popover" selected />
          ) : (
            <p className={styles.emptyMessage}>Select a pin or list card for details.</p>
          )}
        </div>
      </div>
    </div>
  );
}
