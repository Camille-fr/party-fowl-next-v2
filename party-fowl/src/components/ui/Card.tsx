import { cn } from "@/lib/cn";

type CardProps = {
  children: React.ReactNode;
  title?: string;
  className?: string;
};

export default function Card({ children, title, className }: CardProps) {
  return (
    <article className={cn("rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950", className)}>
      {title && (
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
      )}
      <div className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">{children}</div>
    </article>
  );
}
