import { cn } from "@/lib/cn";

type CarouselProps<Item> = {
  title?: string;
  items: Item[];
  renderItem: (item: Item, index: number) => React.ReactNode;
  className?: string;
};

export default function Carousel<Item>({
  items,
  renderItem,
  title,
  className,
}: CarouselProps<Item>) {
  return (
    <section className={cn("space-y-4", className)}>
      {title && <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {items.map((item, index) => (
          <div key={index} className="min-w-[220px]">{renderItem(item, index)}</div>
        ))}
      </div>
    </section>
  );
}
