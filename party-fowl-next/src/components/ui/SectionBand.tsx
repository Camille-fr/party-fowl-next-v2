import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionBandProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  backgroundClassName?: string;
} & HTMLAttributes<HTMLElement>;

export default function SectionBand({
  as: Component = "section",
  children,
  className,
  innerClassName,
  backgroundClassName,
  ...rest
}: SectionBandProps) {
  return (
    <Component
      className={cn("relative isolate overflow-hidden w-full", backgroundClassName)}
      {...rest}
    >
      <div className={cn("relative z-10", className)}>
        <div className={cn("relative z-10", innerClassName)}>{children}</div>
      </div>
    </Component>
  );
}
