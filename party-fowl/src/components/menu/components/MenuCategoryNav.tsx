import type { MenuCategory } from "@/types/cms";

type MenuCategoryNavProps = {
  categories: MenuCategory[];
};

export default function MenuCategoryNav({ categories }: MenuCategoryNavProps) {
  return (
    <div className="flex flex-wrap gap-4 border-b border-zinc-200 pb-4 text-sm uppercase tracking-[0.35em] dark:border-zinc-800">
      {categories.map((category) => (
        <span key={category.id} className="cursor-pointer text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
          {category.name}
        </span>
      ))}
    </div>
  );
}
