import type { CSSProperties } from "react";

import Image from "next/image";

import type { CateringPackage } from "@/lib/catering/catering.mock";

type CateringPackagesGridProps = {
  packages: CateringPackage[];
  anchorId: string;
};

const descriptionClamp: CSSProperties = {
  display: "-webkit-box",
  WebkitLineClamp: 4,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

export default function CateringPackagesGrid({ packages, anchorId }: CateringPackagesGridProps) {
  return (
    <section
      id={anchorId}
      aria-label="Catering menu packages"
      className="space-y-6"
      style={{ scrollMarginTop: "140px" }}
    >
      <div className="space-y-2 text-white">
        <p className="text-[0.65rem] uppercase tracking-[0.6em] text-white/50">Catering Menu</p>
        <h2 className="text-3xl font-semibold uppercase tracking-[0.35em] text-white md:text-4xl">
          Packages for the night
        </h2>
        <p className="max-w-2xl text-sm text-white/70">
          Signature spreads calibrated for big energy—no tired trays, only tailored rhythm, texture, and heat.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {packages.map((pack) => (
          <article
            key={pack.id}
            className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-b from-[#030813]/80 via-[#01030a]/95 to-[#01020a] shadow-[0_40px_120px_rgba(0,0,0,0.75)] transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_45px_110px_rgba(0,0,0,0.8)]"
          >
            <div className="relative">
              {pack.image ? (
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={pack.image.url}
                    alt={pack.image.alt ?? pack.name}
                    fill
                    className="object-cover transition duration-700 ease-out"
                    sizes="(min-width:1024px) 520px, 100vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/95" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_70%)] opacity-60" />
                  <div className="pointer-events-none absolute inset-0 rounded-[30px] border border-white/10 opacity-70" />
                </div>
              ) : (
                <div className="h-64 w-full rounded-[28px] bg-gradient-to-b from-white/10 to-black/60" />
              )}
              <div className="absolute inset-x-6 top-4 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.45em] text-white/60">
                <span>{pack.groupSize}</span>
                <span className="text-sm font-semibold text-[#ff8cb7]">{pack.priceLabel}</span>
              </div>
            </div>
            <div className="space-y-4 px-5 pb-7 pt-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold uppercase tracking-[0.3em] text-white">{pack.name}</h3>
              </div>
              <p className="text-sm text-white/70" style={descriptionClamp}>
                {pack.description}
              </p>
              {pack.highlights?.length ? (
                <ul className="space-y-2 text-[0.65rem] uppercase tracking-[0.35em] text-white/60">
                  {pack.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {pack.tags?.length ? (
                <div className="flex flex-wrap gap-2 text-[0.65rem] uppercase tracking-[0.35em] text-white/60">
                  {pack.tags.map((tag) => (
                    <span
                      key={`${pack.id}-${tag}`}
                      className="rounded-full border border-white/20 bg-white/5 px-3 py-1 shadow-[0_10px_45px_rgba(0,0,0,0.45)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
