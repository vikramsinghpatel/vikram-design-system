import type { ComponentProps, ReactNode } from "react";
import { Button } from "./Button";

export type IconButtonProps = Omit<
  ComponentProps<typeof Button>,
  "children" | "iconOnly" | "aria-label"
> & {
  /** Accessible name for the icon-only action. Also used as the default tooltip. */
  label: string;
  children: ReactNode;
};

export function IconButton({ label, children, title, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      iconOnly
      aria-label={label}
      title={title ?? label}
    >
      {children}
    </Button>
  );
}
