import Image from "next/image";

import type { LocationEntry } from "@/types/cms";

type LocationHeroProps = {
  location: LocationEntry;
};

export default function LocationHero({ location }: LocationHeroProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0 space-y-8">
      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-zinc-900/80 via-zinc-950 to-fuchsia-950/20 p-6 shadow-[0_40px_60px_rgba(0,0,0,0.7)] sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.9fr)]">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">Location detail</p>
            <h1 className="text-4xl font-semibold uppercase leading-tight text-white sm:text-5xl">
              {location.name}
            </h1>
            <p className="text-lg text-white/80">{location.tagline ?? location.description}</p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.4em] text-white/80">
              <span>
                {location.city}, {location.state}
              </span>
              {location.vibe && <span className="text-white/90">{location.vibe}</span>}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-black/50">
            {location.heroImage ? (
              <div className="h-72 w-full">
                <Image
                  src={location.heroImage.url}
                  alt={location.heroImage.alt ?? location.name}
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="h-72 w-full bg-gradient-to-br from-fuchsia-600/30 to-rose-500/20" />
            )}
            <div className="absolute inset-x-6 bottom-6 rounded-[22px] border border-white/20 bg-black/60 p-4 text-sm text-white/80 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Neighborhood spotlight</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {location.description ?? "Local pride in every porch sip."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
