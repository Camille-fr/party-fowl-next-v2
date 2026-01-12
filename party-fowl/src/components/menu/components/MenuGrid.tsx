import MenuItemCard from "./MenuItemCard";
import type { MenuCategory } from "@/types/cms";

type MenuGridProps = {
  categories: MenuCategory[];
};

export default function MenuGrid({ categories }: MenuGridProps) {
  return (
    <div className="space-y-10">
      {categories.map((category) => (
        <section key={category.id} className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-zinc-500">{category.name}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{category.description}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {category.items.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
