import type { HTMLAttributes } from "react";
import { cn } from "../../../lib/cn";

export type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  animate?: boolean;
};

export function Skeleton({
  className,
  animate = true,
  ...props
}: SkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(
        "rounded-md bg-skeleton",
        animate && "animate-pulse motion-reduce:animate-none",
        className,
      )}
    />
  );
}

export type SkeletonTextProps = { className?: string };
export function SkeletonText({ className }: SkeletonTextProps) {
  return (
    <div className={cn("space-y-2", className)} aria-hidden="true">
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border bg-surface p-4" aria-hidden="true">
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-2.5 w-20" />
        </div>
      </div>
      <SkeletonText className="mt-5" />
      <Skeleton className="mt-5 h-28 w-full rounded-lg" />
    </div>
  );
}
