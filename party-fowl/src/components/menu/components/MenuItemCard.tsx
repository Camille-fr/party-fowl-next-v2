import type { MenuItem } from "@/types/cms";

type MenuItemCardProps = {
  item: MenuItem;
};

export default function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-200 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {item.name}
        </h4>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">{item.price}</span>
      </div>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{item.description}</p>
    </article>
  );
}
