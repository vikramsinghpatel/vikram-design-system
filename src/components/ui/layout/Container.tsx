import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

export type ContainerProps = ComponentPropsWithRef<"div"> & { size?: "sm" | "md" | "lg" | "full" };
export function Container({ size = "lg", className, ...props }: ContainerProps) {
 const sizes = { sm: "max-w-2xl", md: "max-w-4xl", lg: "max-w-7xl", full: "max-w-none" };
 return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)} {...props} />;
}
