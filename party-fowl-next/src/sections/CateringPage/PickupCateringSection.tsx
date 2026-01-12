import Image from "next/image";

import Button from "@/components/ui/Button";
import type { CateringMediaSection } from "@/lib/catering/catering.mock";

type PickupCateringSectionProps = {
  section: CateringMediaSection;
  anchorId: string;
};

export default function PickupCateringSection({ section, anchorId }: PickupCateringSectionProps) {
  const primaryMedia = section.media[0];

  return (
    <section
      id={anchorId}
      aria-label="Pickup catering spotlight"
      className="relative grid gap-10 overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-b from-[#030d25]/80 via-[#01030a]/80 to-[#01030a]/95 px-5 py-8 shadow-[0_40px_90px_rgba(0,0,0,0.75)] sm:px-8 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-10"
      style={{ scrollMarginTop: "140px" }}
    >
      <div className="space-y-5">
        <p className="text-[0.65rem] uppercase tracking-[0.6em] text-white/60">Pickup Catering</p>
        <h3 className="text-3xl font-semibold uppercase tracking-[0.35em] text-white md:text-4xl">
          {section.headline}
        </h3>
        <p className="text-lg leading-relaxed text-white/75">{section.body}</p>
        <p className="text-sm uppercase tracking-[0.5em] text-white/60">
          Perfect for office lunches, small events, and last-minute plans.
        </p>
        <Button
          href={section.cta.href}
          variant={section.cta.variant ?? "secondary"}
          className="w-fit rounded-[26px] border border-white/25 px-8 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.45em] shadow-[0_18px_60px_rgba(0,0,0,0.65)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dc3b8]"
        >
          {section.cta.label}
        </Button>
      </div>
      {primaryMedia && (
        <div className="relative w-full overflow-hidden rounded-[28px] border border-white/10 bg-black/40">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={primaryMedia.url}
              alt={primaryMedia.alt ?? section.headline}
              fill
              className="object-cover transition duration-700 ease-out"
              sizes="(min-width:1280px) 520px, (min-width:768px) 40vw, 100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_75%)] opacity-60" />
          </div>
          <div className="absolute -bottom-4 right-6 inline-flex rounded-full border border-white/25 bg-white/5 px-4 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-white/70 backdrop-blur">
            Pickup ease
          </div>
        </div>
      )}
    </section>
  );
}
