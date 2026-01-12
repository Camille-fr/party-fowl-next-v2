import Image from "next/image";

import Button from "@/components/ui/Button";
import type { CateringMediaSection } from "@/lib/catering/catering.mock";

type PrivateEventSectionProps = {
  section: CateringMediaSection;
  anchorId: string;
};

export default function PrivateEventSection({ section, anchorId }: PrivateEventSectionProps) {
  const primaryMedia = section.media[0];
  const secondaryMedia = section.media[1];

  return (
    <section
      id={anchorId}
      aria-label="Private event spotlight"
      className="relative grid gap-10 overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-b from-[#02050f]/80 via-[#01030a]/85 to-[#01020a]/95 px-5 py-8 shadow-[0_40px_120px_rgba(0,0,0,0.75)] sm:px-8 sm:py-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-10"
      style={{ scrollMarginTop: "140px" }}
    >
      <div className="space-y-5">
        <p className="text-[0.65rem] uppercase tracking-[0.6em] text-white/60">Private Event</p>
        <h3 className="text-3xl font-semibold uppercase tracking-[0.35em] text-white md:text-4xl">
          {section.headline}
        </h3>
        <p className="text-lg leading-relaxed text-white/75">{section.body}</p>
        <p className="text-sm uppercase tracking-[0.5em] text-white/60">
          Private parties. Big energy. Zero chill.
        </p>
        <Button
          href={section.cta.href}
          variant={section.cta.variant ?? "primary"}
          className="w-fit rounded-[26px] border border-white/25 px-8 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.45em] shadow-[0_20px_70px_rgba(255,0,143,0.4)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff87b7]"
        >
          {section.cta.label}
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        {primaryMedia && (
          <div className="relative w-full overflow-hidden rounded-[30px] border border-white/10 bg-black/50">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={primaryMedia.url}
                alt={primaryMedia.alt ?? section.headline}
                fill
                className="object-cover transition duration-700 ease-out"
                sizes="(min-width:1280px) 520px, (min-width:768px) 45vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(255,255,255,0.12),_transparent_75%)]" />
            </div>
            <span className="absolute left-6 bottom-6 inline-flex rounded-full border border-white/30 bg-white/5 px-4 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-white/80 backdrop-blur">
              {primaryMedia.label ?? "Private energy"}
            </span>
          </div>
        )}
        {secondaryMedia && (
          <div className="relative w-full overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-r from-[#02040c]/70 to-[#03070f]/80">
            <div className="relative aspect-[5/2] w-full">
              <Image
                src={secondaryMedia.url}
                alt={secondaryMedia.alt ?? section.headline}
                fill
                className="object-cover"
                sizes="(min-width:1024px) 540px, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/80" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
