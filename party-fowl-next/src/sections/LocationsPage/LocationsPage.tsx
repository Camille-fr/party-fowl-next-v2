'use client';

import { useCallback, useEffect, useMemo, useState } from "react";

import BlueBackgroundZone from "@/components/ui/BlueBackgroundZone";
import Container from "@/components/ui/Container";
import type { Location, LocationsPageData } from "@/lib/locations/locations.mock";

import LocationListView from "./LocationListView";
import LocationsFinder from "./LocationsFinder";
import styles from "./LocationsPage.module.css";
import { pageZoneClasses } from "@/lib/page-zone";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const toRadians = (value: number) => (value * Math.PI) / 180;
const haversine = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return 6371 * c;
};

type MapPosition = {
  x: number;
  y: number;
};

type LocationsPageProps = {
  data: LocationsPageData;
};

export default function LocationsPage({ data }: LocationsPageProps) {
  const [cityQuery, setCityQuery] = useState("");
  const [zipQuery, setZipQuery] = useState("");
  const [selectedLocationId, setSelectedLocationId] = useState(data.locations[0]?.id ?? "");
  const [isLocating, setIsLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState<string | null>(null);

  const normalizedCity = cityQuery.trim().toLowerCase();
  const normalizedZip = zipQuery.trim();

  const filteredLocations = useMemo(() => {
    return data.locations.filter((location) => {
      const cityMatch = normalizedCity ? location.city.toLowerCase().includes(normalizedCity) : true;
      const zipMatch = normalizedZip ? location.zip.startsWith(normalizedZip) : true;
      return cityMatch && zipMatch;
    });
  }, [data.locations, normalizedCity, normalizedZip]);

  useEffect(() => {
    if (filteredLocations.length === 0) {
      queueMicrotask(() => {
        setSelectedLocationId("");
      });
      return;
    }

    if (!filteredLocations.some((location) => location.id === selectedLocationId)) {
      queueMicrotask(() => {
        setSelectedLocationId(filteredLocations[0].id);
      });
    }
  }, [filteredLocations, selectedLocationId]);

  useEffect(() => {
    if (!selectedLocationId) {
      return;
    }

    const targetElement = document.querySelector<HTMLElement>(`[data-location-id="${selectedLocationId}"]`);
    targetElement?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedLocationId]);

  const mapBounds = useMemo(() => {
    if (data.locations.length === 0) {
      return { minLat: 0, maxLat: 0, minLng: 0, maxLng: 0 };
    }

    const latitudes = data.locations.map((location) => location.lat);
    const longitudes = data.locations.map((location) => location.lng);
    return {
      minLat: Math.min(...latitudes),
      maxLat: Math.max(...latitudes),
      minLng: Math.min(...longitudes),
      maxLng: Math.max(...longitudes),
    };
  }, [data.locations]);

  const mapPositions = useMemo(() => {
    const positions: Record<string, MapPosition> = {};
    const latRange = mapBounds.maxLat - mapBounds.minLat || 0.01;
    const lngRange = mapBounds.maxLng - mapBounds.minLng || 0.01;
    const padding = 0.08;

    data.locations.forEach((location) => {
      const normalizedX = (location.lng - mapBounds.minLng) / lngRange;
      const normalizedY = 1 - (location.lat - mapBounds.minLat) / latRange;
      const paddedX = clamp(normalizedX * (1 - padding * 2) + padding, 0, 1);
      const paddedY = clamp(normalizedY * (1 - padding * 2) + padding, 0, 1);

      positions[location.id] = { x: paddedX * 100, y: paddedY * 100 };
    });

    return positions;
  }, [data.locations, mapBounds]);

  const selectedLocation =
    filteredLocations.find((location) => location.id === selectedLocationId) ??
    data.locations.find((location) => location.id === selectedLocationId);

  const handleUseMyLocation = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setLocationMessage("Location services unavailable.");
      return;
    }

    setIsLocating(true);
    setLocationMessage("Pinpointing the closest coop...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const candidates = filteredLocations.length ? filteredLocations : data.locations;

        if (candidates.length === 0) {
          setLocationMessage("No locations are available right now.");
          setIsLocating(false);
          return;
        }

        let nearest = candidates[0];
        let nearestDistance = Number.POSITIVE_INFINITY;

        for (const location of candidates) {
          const distance = haversine(latitude, longitude, location.lat, location.lng);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearest = location;
          }
        }

        setSelectedLocationId(nearest.id);
        setLocationMessage(`Locked into ${nearest.name}`);
        setIsLocating(false);
      },
      (error) => {
        setIsLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationMessage("Location blocked. Use city or ZIP filters.");
        } else {
          setLocationMessage("Location unavailable. Try city or ZIP.");
        }
      },
      { enableHighAccuracy: true },
    );
  }, [data.locations, filteredLocations]);

  const handleClearFilters = useCallback(() => {
    setCityQuery("");
    setZipQuery("");
    setLocationMessage(null);
    setSelectedLocationId(data.locations[0]?.id ?? "");
  }, [data.locations]);

  return (
    <div className={styles.page}>
      <BlueBackgroundZone className={pageZoneClasses}>
        <Container>
          <div className={styles.layout}>
            <LocationsFinder
              className={styles.finderSection}
              headline={data.headline}
              headlineLines={data.headlineLines}
              subhead={data.subhead}
              filter={data.filter}
              cityQuery={cityQuery}
              zipQuery={zipQuery}
              onCityChange={setCityQuery}
              onZipChange={setZipQuery}
              onClearFilters={handleClearFilters}
              onUseMyLocation={handleUseMyLocation}
              onSelectLocation={setSelectedLocationId}
              isLocating={isLocating}
              locationMessage={locationMessage}
              filteredLocations={filteredLocations}
              selectedLocationId={selectedLocationId}
              selectedLocation={selectedLocation ?? undefined}
              mapPositions={mapPositions}
            />
            <LocationListView
              className={styles.listSection}
              locations={filteredLocations}
              selectedLocationId={selectedLocationId}
              onSelectLocation={setSelectedLocationId}
            />
          </div>
        </Container>
      </BlueBackgroundZone>
    </div>
  );
}
