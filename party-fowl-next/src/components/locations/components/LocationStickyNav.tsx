import type { LocationNavLink } from "@/types/cms";

const defaultLinks: LocationNavLink[] = [
  { label: "Details", href: "#details" },
  { label: "Menu & Specials", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Plan Your Visit", href: "#visit" },
];

type LocationStickyNavProps = {
  links?: LocationNavLink[];
};

export default function LocationStickyNav({ links }: LocationStickyNavProps) {
  const navLinks = links?.length ? links : defaultLinks;

  return (
    <nav
      aria-label="Location navigation"
      className="sticky z-20 border-b border-zinc-800 bg-zinc-950/95 px-4 py-3 backdrop-blur sm:px-6"
      style={{ top: "var(--pf-header-height, 0px)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto text-xs uppercase tracking-[0.35em] text-zinc-400">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-sm font-semibold text-white transition hover:text-fuchsia-400"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
