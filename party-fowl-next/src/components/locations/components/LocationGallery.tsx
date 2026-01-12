import Image from "next/image";

import type { LocationEntry } from "@/types/cms";

type LocationGalleryProps = {
  location: LocationEntry;
};

export default function LocationGallery({ location }: LocationGalleryProps) {
  const gallery = location.gallery ?? [];
  if (!gallery.length) {
    return null;
  }

  return (
    <section id="gallery" className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-0">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">Mood gallery</p>
        <h2 className="text-3xl font-semibold uppercase text-white sm:text-4xl">Mood over quantity</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((image) => (
          <div
            key={image.url}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40"
          >
            <Image
              src={image.url}
              alt={image.alt ?? location.name}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
