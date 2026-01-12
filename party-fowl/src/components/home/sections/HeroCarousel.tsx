import { getMediaUrl } from "@/lib/media";
import type { HomeHeroSlide } from "@/content/home.mock";

type HeroCarouselProps = {
  slides: HomeHeroSlide[];
};

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-6 md:flex-row">
        {slides.map((slide) => (
          <article
            key={slide.title}
            className="flex-1 rounded-3xl bg-cover bg-center p-8 text-white shadow-2xl"
            style={{ backgroundImage: `linear-gradient(120deg, rgba(15,23,42,0.9), rgba(15,23,42,0.4)), url(${getMediaUrl(slide.image)})` }}
          >
            <p className="text-sm uppercase tracking-[0.5em] text-fuchsia-300">
              Party Fowl
            </p>
            <h2 className="mt-4 text-3xl font-bold">{slide.title}</h2>
            <p className="mt-2 text-base text-zinc-100">{slide.strapline}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
