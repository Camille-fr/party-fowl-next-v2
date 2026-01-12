import { cn } from "@/lib/cn";
import type { LocationEntry } from "@/types/cms";

type LocationMapProps = {
  location: LocationEntry;
  className?: string;
};

export default function LocationMap({ location }: LocationMapProps) {
  return (
    <div
      className={cn(
        "h-full w-full rounded-3xl bg-gradient-to-br from-fuchsia-600/20 to-rose-500/20 p-6 text-sm text-fuchsia-500",
        className,
      )}
    >
      <p className="text-xs uppercase tracking-[0.4em] text-fuchsia-500">Map</p>
      <p className="mt-4 text-lg font-semibold text-white">{location.name}</p>
      <p className="text-sm text-white/80">{location.address}</p>
    </div>
  );
}
