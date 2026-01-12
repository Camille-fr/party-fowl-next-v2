import type { HomePromotion } from "@/content/home.mock";

type CateringPromoProps = {
  promo: HomePromotion;
};

export default function CateringPromo({ promo }: CateringPromoProps) {
  return (
    <section className="rounded-3xl border border-dashed border-fuchsia-500 bg-fuchsia-50 p-8 dark:border-fuchsia-400/60 dark:bg-fuchsia-950/40">
      <div className="flex flex-col gap-4">
        <p className="text-sm uppercase tracking-[0.4em] text-fuchsia-500">Catering</p>
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{promo.headline}</h3>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">{promo.body}</p>
        <a
          href={promo.cta.href}
          className="inline-flex w-fit items-center justify-center rounded-full bg-fuchsia-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-fuchsia-500"
        >
          {promo.cta.label}
        </a>
      </div>
    </section>
  );
}
