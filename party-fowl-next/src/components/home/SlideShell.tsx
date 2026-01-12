import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type SlideShellProps = {
  index: string;
  title: string;
  description: string;
  status?: string;
  notes?: string;
  className?: string;
  children?: ReactNode;
};

export default function SlideShell({
  index,
  title,
  description,
  status = "pending",
  notes,
  className,
  children,
}: SlideShellProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-sm shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950/60 dark:shadow-zinc-900/60",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Slide {index}</p>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">{status}</span>
      </header>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
      <div className="mt-2 flex-1 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/70 p-4 text-xs uppercase tracking-[0.3em] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400">
        {children ?? notes ?? "Drop responsive TSX for desktop + mobile here (single component, responsive Tailwind)."}
      </div>
    </article>
  );
}
