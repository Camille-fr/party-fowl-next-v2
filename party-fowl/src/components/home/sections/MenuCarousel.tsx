import Carousel from "@/components/ui/Carousel";
import type { HomeHighlight } from "@/content/home.mock";

type MenuCarouselProps = {
  highlights: HomeHighlight[];
};

export default function MenuCarousel({ highlights }: MenuCarouselProps) {
  return (
    <Carousel
      title="Menu highlights"
      items={highlights}
      renderItem={(item) => (
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
          <p className="text-lg font-semibold">{item.name}</p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{item.description}</p>
        </div>
      )}
    />
  );
}
