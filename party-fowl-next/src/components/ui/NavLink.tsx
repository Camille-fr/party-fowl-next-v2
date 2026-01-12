import Link, { type LinkProps } from "next/link";

import { cn } from "@/lib/cn";

type NavLinkProps = LinkProps & {
  className?: string;
  isActive?: boolean;
  children: React.ReactNode;
};

const baseClasses = "inline-flex items-center justify-center rounded-full text-[0.65rem] font-semibold tracking-[0.35em] uppercase text-white/70 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/70 focus-visible:ring-offset-black";

export default function NavLink({ className, isActive, children, ...props }: NavLinkProps) {
  return (
    <Link
      {...props}
      aria-current={isActive ? "page" : undefined}
      className={cn(baseClasses, isActive && "text-white", className)}
    >
      {children}
    </Link>
  );
}
