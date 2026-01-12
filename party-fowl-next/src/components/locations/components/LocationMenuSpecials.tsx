import Image from "next/image";

import Button from "@/components/ui/Button";
import type { LocationEntry } from "@/types/cms";

type LocationMenuSpecialsProps = {
  location: LocationEntry;
};

export default function LocationMenuSpecials({ location }: LocationMenuSpecialsProps) {
  const menuHighlights = location.menuHighlights ?? [];
  const specials = location.specials ?? [];

  if (!menuHighlights.length && !specials.length) {
    return null;
  }

  return (
    <section id="menu" className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-0">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">Menu & specials</p>
        <h2 className="text-3xl font-semibold uppercase text-white sm:text-4xl">
          Menu & specials
        </h2>
        <p className="text-sm text-zinc-400">{location.tagline ?? "Treats built for the upstairs energy."}</p>
      </div>
      {menuHighlights.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {menuHighlights.map((highlight) => (
            <article
              key={highlight.id}
              className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-950/60 p-6 shadow-[0_25px_55px_rgba(0,0,0,0.45)]"
            >
              <div>
                {highlight.label && (
                  <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">{highlight.label}</p>
                )}
                <h3 className="mt-3 text-2xl font-semibold text-white">{highlight.title}</h3>
                <p className="mt-3 text-sm text-zinc-200">{highlight.description}</p>
                {highlight.detail && (
                  <p className="mt-3 text-xs uppercase tracking-[0.4em] text-zinc-400">
                    {highlight.detail}
                  </p>
                )}
                {highlight.image && (
                  <div className="relative mt-6 h-44 w-full overflow-hidden rounded-2xl border border-white/10">
                    <Image
                      src={highlight.image.url}
                      alt={highlight.image.alt ?? highlight.title}
                      fill
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
              </div>
              {highlight.ctaLabel && highlight.ctaHref && (
                <Button
                  href={highlight.ctaHref}
                  variant="ghost"
                  className="mt-6 w-full text-xs uppercase tracking-[0.4em]"
                >
                  {highlight.ctaLabel}
                </Button>
              )}
            </article>
          ))}
        </div>
      )}
      {specials.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-2">
          {specials.map((special) => (
            <article
              key={special.id}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 to-rose-500/5 p-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">Special</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{special.title}</h3>
                <p className="mt-3 text-sm text-zinc-200">{special.description}</p>
                {special.detail && (
                  <p className="mt-3 text-xs uppercase tracking-[0.4em] text-zinc-400">
                    {special.detail}
                  </p>
                )}
              </div>
              {special.ctaLabel && special.ctaHref && (
                <Button
                  href={special.ctaHref}
                  variant="secondary"
                  className="mt-6 w-full text-xs uppercase tracking-[0.4em]"
                >
                  {special.ctaLabel}
                </Button>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
