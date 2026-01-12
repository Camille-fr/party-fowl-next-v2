import Link from "next/link";
import { routes } from "@/lib/routes";

const navLinks = [
  { label: "Menu", href: routes.menu },
  { label: "Locations", href: routes.locations },
  { label: "Catering", href: routes.catering },
  { label: "Rewards", href: routes.rewards },
  { label: "News", href: routes.news },
  { label: "Order", href: routes.orderNow },
];

export default function Nav() {
  return (
    <nav className="flex items-center gap-6 text-sm uppercase tracking-[0.2em]">
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} className="transition hover:text-fuchsia-600">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
