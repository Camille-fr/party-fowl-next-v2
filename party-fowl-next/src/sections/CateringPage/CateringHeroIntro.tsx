import Image from "next/image";

import Button from "@/components/ui/Button";
import type { CateringHero } from "@/lib/catering/catering.mock";

type CateringHeroIntroProps = {
  hero: CateringHero;
};

type AccentConfig = {
  gradient: string;
  glow: string;
  label: string;
};

const accentPalette: Record<NonNullable<CateringHero["accentStyle"]>, AccentConfig> = {
  electric: {
    gradient: "linear-gradient(90deg, #ff4a9d, #ff79b8, #8e56ff)",
    glow: "rgba(255, 76, 123, 0.45)",
    label: "Electric daylight",
  },
  teal: {
    gradient: "linear-gradient(90deg, #3ec7c4, #1fb3ff, #1d6efa)",
    glow: "rgba(44, 203, 255, 0.4)",
    label: "Teal wave",
  },
  radiant: {
    gradient: "linear-gradient(90deg, #ffd600, #ff8b00, #ff4a00)",
    glow: "rgba(255, 141, 0, 0.55)",
    label: "Radiant gold",
  },
};

export default function CateringHeroIntro({ hero }: CateringHeroIntroProps) {
  const media = hero.backgroundMedia[0];
  const accentKey = hero.accentStyle ?? "electric";
  const accentMode = accentPalette[accentKey];

  return (
    <section
      aria-label="Catering hero"
      className="relative isolate overflow-hidden rounded-[34px] border border-white/15 bg-gradient-to-b from-[#05142f] via-[#03070f] to-[#01030a] shadow-[0_30px_110px_rgba(0,0,0,0.85)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#091a3a]/40 via-[#030712]/80 to-[#01030a]/95" />
        <div className="absolute inset-0 rounded-[34px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-30 mix-blend-screen" />
        <div className="absolute inset-0 blur-[120px]" style={{ background: accentMode.gradient, opacity: 0.4 }} />
      </div>
      <div className="relative z-10 grid gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-14">
        <div className="space-y-6">
          <p className="text-[0.65rem] uppercase tracking-[0.7em] text-white/60">
            Catering built for crowds, cravings, and zero chill.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-1.5 flex-1 rounded-full" style={{ background: accentMode.gradient }} />
              <span className="text-[0.65rem] uppercase tracking-[0.7em] text-white/50">
                {accentMode.label}
              </span>
            </div>
            <h1 className="text-4xl font-semibold uppercase tracking-[0.32em] text-white sm:text-5xl lg:text-[3.9rem]">
              {hero.headline}
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-white/70 sm:text-xl">
              {hero.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {hero.ctas.map((cta) => (
              <Button
                key={`${cta.label}-${cta.href}`}
                href={cta.href}
                variant={cta.variant ?? "primary"}
                className="min-w-[180px] px-5 text-[0.75rem] font-semibold tracking-[0.4em]"
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          {media && (
            <div
              className="relative w-full max-w-[520px] overflow-hidden rounded-[32px] border border-white/10 bg-black/60 shadow-[0_40px_140px_rgba(0,0,0,0.85)]"
              style={{ boxShadow: `0 40px 110px ${accentMode.glow}` }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={media.url}
                  alt={media.alt ?? hero.headline}
                  fill
                  className="object-cover transition duration-700 ease-out"
                  sizes="(min-width:1024px) 520px, 100vw"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black/95" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(255,255,255,0.18),_transparent_70%)] opacity-80" />
              </div>
              <div className="pointer-events-none absolute inset-0 border border-white/10" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.12),_transparent_75%)]" />
              <div className="absolute left-6 bottom-6 flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-4 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-white/80 backdrop-blur">
                {media.label ?? "Crowd raising glasses"}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
