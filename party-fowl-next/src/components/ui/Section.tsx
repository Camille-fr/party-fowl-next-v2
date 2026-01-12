import { cn } from "@/lib/cn";

type SectionProps = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ title, subtitle, children, className }: SectionProps) {
  return (
    <section
      className={cn(
        "space-y-3 border-b border-zinc-200 pb-8 dark:border-zinc-800 last:border-b-0 last:pb-0",
        className,
      )}
    >
      {title && (
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
      )}
      {subtitle && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      )}
      <div>{children}</div>
    </section>
  );
}
