import Link from "next/link";

import { cn } from "@/lib/cn";

type PillLink = {
  label: string;
  href?: string;
  onClick?: () => void;
  isActive?: boolean;
};

type PillsNavProps = {
  items: PillLink[];
  label?: string;
  className?: string;
};

export default function PillsNav({ items, label = "Jump to", className }: PillsNavProps) {
  if (!items.length) {
    return null;
  }

  const pillClassNames = (isActive?: boolean) =>
    cn(
      "flex-shrink-0 rounded-full border border-white/30 bg-white/5 px-4 py-2 text-[0.65rem] uppercase tracking-[0.45em] text-white/80 transition duration-200 hover:border-white/60 hover:bg-white/10 hover:text-white focus-visible:border-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60",
      isActive &&
        "border-white bg-white/15 text-white shadow-[0_0_20px_rgba(255,255,255,0.35)] -translate-y-0.5",
    );

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-[0.55rem] uppercase tracking-[0.4em] text-white/70">{label}</p>
      <div className="relative">
        <div
          className="flex gap-[clamp(10px,2.2vw,14px)] overflow-x-auto pb-1 pr-2 text-[0.65rem] uppercase tracking-[0.45em] text-white/80"
          role="tablist"
          aria-label="Menu categories"
        >
          {items.map((item, index) => {
            const pillClassName = pillClassNames(item.isActive);

            if (item.href) {
              return (
                <Link key={`pill-${index}`} href={item.href} className={pillClassName}>
                  {item.label}
                </Link>
              );
            }

            return (
              <button
                key={`pill-${index}`}
                type="button"
                onClick={item.onClick}
                className={pillClassName}
                role="tab"
                aria-selected={item.isActive}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#010105] via-[#010105]/20 to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
