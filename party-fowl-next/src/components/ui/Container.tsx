import { cn } from "@/lib/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[min(100%,_1440px)] px-[clamp(18px,4vw,42px)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
