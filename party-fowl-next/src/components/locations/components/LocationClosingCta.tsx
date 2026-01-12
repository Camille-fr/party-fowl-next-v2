import Button from "@/components/ui/Button";
import type { LocationEntry } from "@/types/cms";

type LocationClosingCtaProps = {
  location: LocationEntry;
};

export default function LocationClosingCta({ location }: LocationClosingCtaProps) {
  const cta = location.closingCta;
  if (!cta) {
    return null;
  }

  return (
    <section id="visit" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0">
      <div className="rounded-[40px] border border-white/15 bg-gradient-to-br from-fuchsia-600/80 via-purple-900/80 to-rose-500/70 p-8 text-white shadow-[0_35px_90px_rgba(102,0,134,0.75)]">
        {cta.eyebrow && (
          <p className="text-xs uppercase tracking-[0.4em] text-white/80">{cta.eyebrow}</p>
        )}
        <h2 className="mt-3 text-3xl font-semibold uppercase sm:text-4xl">{cta.headline}</h2>
        <p className="mt-3 text-sm text-white/80">{cta.subhead}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button
            variant="primary"
            href={cta.primaryHref}
            className="text-xs uppercase tracking-[0.4em]"
          >
            {cta.primaryLabel}
          </Button>
          {cta.secondaryLabel && cta.secondaryHref && (
            <Button
              variant="secondary"
              href={cta.secondaryHref}
              className="text-xs uppercase tracking-[0.4em]"
            >
              {cta.secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
