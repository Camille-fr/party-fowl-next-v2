import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/cn";

import styles from "./TexturedBlueBackground.module.css";

type TexturedBlueBackgroundProps<T extends ElementType = "div"> = {
  as?: T;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

const TexturedBlueBackground = forwardRef(
  <T extends ElementType = "div">(
    { as, className, children, ...rest }: TexturedBlueBackgroundProps<T>,
    ref: ComponentPropsWithoutRef<T>["ref"],
  ) => {
    const Component = (as ?? "div") as ElementType;
    return (
      <Component ref={ref} className={cn(styles.root, className)} {...rest}>
        {children}
      </Component>
    );
  },
) as <T extends ElementType = "div">(
  props: TexturedBlueBackgroundProps<T> & { ref?: ComponentPropsWithoutRef<T>["ref"] },
) => JSX.Element;

export default TexturedBlueBackground;
