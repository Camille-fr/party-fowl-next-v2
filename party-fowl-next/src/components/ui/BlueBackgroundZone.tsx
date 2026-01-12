import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/cn";

import styles from "./BlueBackgroundZone.module.css";

type BlueBackgroundZoneProps<T extends ElementType = "div"> = {
  as?: T;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

const BlueBackgroundZone = forwardRef(
  <T extends ElementType = "div">(
    { as, className, children, ...rest }: BlueBackgroundZoneProps<T>,
    ref: ComponentPropsWithoutRef<T>["ref"],
  ) => {
    const Component = (as ?? "div") as ElementType;

    return (
      <Component ref={ref} className={cn(styles.zone, className)} {...rest}>
        <div className={styles.stickyLayer} aria-hidden="true">
          <div className={styles.stickyLayerInner} />
        </div>
        <div className={styles.content}>{children}</div>
      </Component>
    );
  },
) as <T extends ElementType = "div">(
  props: BlueBackgroundZoneProps<T> & { ref?: ComponentPropsWithoutRef<T>["ref"] },
) => JSX.Element;

BlueBackgroundZone.displayName = "BlueBackgroundZone";

export default BlueBackgroundZone;
