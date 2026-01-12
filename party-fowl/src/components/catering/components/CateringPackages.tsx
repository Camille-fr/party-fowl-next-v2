import type { CateringPackage } from "@/content/catering.mock";

type CateringPackagesProps = {
  packages: CateringPackage[];
};

export default function CateringPackages({ packages }: CateringPackagesProps) {
  return (
    <section className="space-y-6">
      {packages.map((pack) => (
        <article
          key={pack.name}
          className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{pack.name}</h3>
            <span className="text-sm font-semibold text-fuchsia-600">{pack.price}</span>
          </div>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{pack.description}</p>
        </article>
      ))}
    </section>
  );
}
