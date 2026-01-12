import type { CTA } from "@/types/cta";

type FooterCTAProps = {
  cta: CTA;
};

export default function FooterCTA({ cta }: FooterCTAProps) {
  return (
    <section className="bg-zinc-900 px-6 py-12 text-center text-white">
      <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">Share the love</p>
      <h3 className="mt-3 text-2xl font-semibold">{cta.label}</h3>
      <a
        href={cta.href}
        className="mt-6 inline-flex justify-center rounded-full border border-white/40 px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] transition hover:border-white hover:bg-white/10"
      >
        {cta.label}
      </a>
    </section>
  );
}
