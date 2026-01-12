import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type AnchorButtonProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

type NativeButtonProps = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variantClass = {
  primary: "legacy-btn--order",
  secondary: "legacy-btn--locations",
  ghost: "legacy-btn--ghost",
};

export default function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  const classes = cn("legacy-btn", variantClass[variant], className);

  if ("href" in props) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
    </button>
  );
}
