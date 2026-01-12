import type { CTA } from "@/types/cta";

type CTABandProps = {
  cta: CTA;
};

export default function CTABand({ cta }: CTABandProps) {
  return (
    <section className="mx-auto max-w-4xl rounded-3xl bg-zinc-950 px-8 py-10 text-center text-white">
      <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">Order with us</p>
      <h3 className="mt-3 text-3xl font-semibold">{cta.label}</h3>
      <a
        href={cta.href}
        className="mt-6 inline-flex w-full justify-center rounded-full bg-fuchsia-600 px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] transition hover:bg-fuchsia-500 sm:w-auto"
      >
        {cta.label}
      </a>
    </section>
  );
}
