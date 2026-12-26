import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

export type AspectRatioProps = ComponentPropsWithRef<"div"> & { ratio?: number };
export function AspectRatio({ ratio = 16 / 9, className, style, ...props }: AspectRatioProps) {
 const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9;
 return <div className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: safeRatio, ...style }} {...props} />;
}
