'use client';

import Link from "next/link";
import type { KeyboardEvent } from "react";

import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { Location } from "@/lib/locations/locations.mock";

import styles from "./LocationCard.module.css";

type LocationCardProps = {
  location: Location;
  selected?: boolean;
  onSelect?: () => void;
  variant?: "list" | "popover";
  className?: string;
};

const buildActions = (location: Location) => {
  const sanitizedPhone = location.phone?.replace(/[^+\d]/g, "");
  const actions = [
    { label: "Order pickup", href: location.orderWebsiteUrl, kind: "primary" as const },
    { label: "Order on DoorDash", href: location.doordashUrl, kind: "secondary" as const },
  ];

  if (sanitizedPhone) {
    actions.push({ label: "Call location", href: `tel:${sanitizedPhone}`, kind: "secondary" as const });
  }

  return actions;
};

export default function LocationCard({
  location,
  selected,
  onSelect,
  variant = "list",
  className,
}: LocationCardProps) {
  const actions = buildActions(location);
  const interactive = typeof onSelect === "function";
  const today = location.hours[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!interactive) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect?.();
    }
  };

  return (
    <article
      className={cn(
        styles.card,
        variant === "popover" ? styles.popover : styles.list,
        selected ? styles.selected : null,
        interactive ? styles.interactive : null,
        className,
      )}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? selected : undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={interactive ? handleKeyDown : undefined}
      data-location-id={location.id}
    >
      <header className={styles.header}>
        <div>
          <p className={styles.name}>{location.name}</p>
          <p className={styles.addressLine}>
            {location.city}, {location.state}
          </p>
        </div>
        {location.featured && <span className={styles.badge}>Featured</span>}
      </header>

      <p className={styles.address}>
        {location.address1}
        {location.address2 ? (
          <>
            <br />
            {location.address2}
          </>
        ) : null}
        <br />
        {location.city}, {location.state} {location.zip}
      </p>

      <div className={styles.metaRow}>
        <span className={styles.metaLabel}>Open</span>
        <span className={styles.metaValue}>
          {today.open} – {today.close}
        </span>
        {today.note ? <span className={styles.metaNote}>{today.note}</span> : null}
      </div>

      {location.tags?.length ? (
        <div className={styles.tags}>
          {location.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className={styles.actions}>
        {actions.map((action) => {
          const isPhone = action.href.startsWith("tel:");
          const isExternal = !isPhone;
          return (
            <a
              key={action.label}
              href={action.href}
              className={cn(
                styles.cta,
                action.kind === "primary" ? styles.primary : styles.secondary,
              )}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
            >
              {action.label}
            </a>
          );
        })}
      </div>

      {variant === "list" && (
        <div className={styles.detailLink}>
          <Link href={routes.locationDetail(location.slug)} className={styles.detailAnchor}>
            View location details
          </Link>
        </div>
      )}
    </article>
  );
}
