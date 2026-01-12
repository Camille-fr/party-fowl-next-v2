import type { CTA } from "@/types/cta";

type CateringFormProps = {
  cta: CTA;
};

export default function CateringForm({ cta }: CateringFormProps) {
  return (
    <section className="rounded-3xl border border-fuchsia-500/40 bg-fuchsia-50/40 p-6 dark:border-fuchsia-400 dark:bg-fuchsia-950/20">
      <p className="text-sm uppercase tracking-[0.4em] text-fuchsia-500">Catering form</p>
      <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Tell us about your upcoming event.</p>
      <div className="mt-4 space-y-4 text-sm text-zinc-600 dark:text-zinc-300">
        <p>Share the date, guest count, and desired package.</p>
        <p>We usually respond within one business day.</p>
      </div>
      <a
        href={cta.href}
        className="mt-6 inline-flex w-full justify-center rounded-full bg-fuchsia-600 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-fuchsia-500"
      >
        {cta.label}
      </a>
    </section>
  );
}
