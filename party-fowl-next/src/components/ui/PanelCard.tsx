import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

const DEFAULT_MENU_HREF = "/menu";
const PANEL_FALLBACK_IMAGE =
  "/assets/home/slide-03/official_Food_images/brunch/nacho-ordinary-breakfast-nachos.jpg";

type PanelCardProps = {
  title: string;
  description?: string;
  tag?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  priority?: boolean;
  className?: string;
};

export default function PanelCard({
  title,
  description,
  tag,
  imageSrc,
  imageAlt,
  href,
  priority = false,
  className,
}: PanelCardProps) {
  return (
    <Link
      href={href ?? DEFAULT_MENU_HREF}
      aria-label={`Explore ${title}`}
      className={cn(
        "group relative block h-full w-full overflow-hidden rounded-none border border-black/75 bg-[#010103]/60 shadow-none transition duration-500 will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40",
        className,
      )}
    >
      <div className="relative h-full w-full">
        <Image
          src={imageSrc ?? PANEL_FALLBACK_IMAGE}
          alt={imageAlt ?? title}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 360px, (min-width: 1024px) 320px, (min-width: 768px) 280px, 240px"
          className="relative h-full w-full object-cover filter grayscale contrast-[1.05] transition duration-700 ease-out will-change-transform group-hover:contrast-[1.15] group-hover:grayscale-0 group-hover:scale-105 group-focus-visible:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent opacity-90" />
        <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70" aria-hidden="true">
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(244,0,18,0.4),_transparent_60%)]" />
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_82%_40%,_rgba(125,195,184,0.35),_transparent_55%)]" />
        </div>
        <div className="pointer-events-none absolute inset-0 border border-white/5 opacity-50" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-6 pt-4 text-center sm:text-left z-20">
          {tag && (
            <p className="text-[0.65rem] uppercase tracking-[0.45em] text-white/70">
              {tag}
            </p>
          )}
          <p className="font-[var(--font-buttergone,'Buttergone')] text-[clamp(26px,3.2vw,32px)] leading-tight text-white">
            {title}
          </p>
          {description && (
            <p className="mt-1 text-sm leading-relaxed text-white/85">{description}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
