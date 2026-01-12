import Link from "next/link";
import { routes } from "@/lib/routes";
import type { LocationEntry } from "@/types/cms";

type LocationCardProps = {
  location: LocationEntry;
};

export default function LocationCard({ location }: LocationCardProps) {
  return (
    <article className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">{location.city}</p>
      <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">{location.name}</h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{location.address}</p>
      <p className="mt-4 text-xs uppercase tracking-[0.4em] text-zinc-500">Hours</p>
      <ul className="text-sm text-zinc-600 dark:text-zinc-300">
        {location.hours.map((hour) => (
          <li key={hour}>{hour}</li>
        ))}
      </ul>
      <Link
        href={routes.locationDetail(location.slug)}
        className="mt-6 inline-flex text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-600"
      >
        View details
      </Link>
    </article>
  );
}
