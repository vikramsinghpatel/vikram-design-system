import { lazy, Suspense, useState } from "react";
import { Button } from "../ui/Button";

const LiveComponentPlayground = lazy(() =>
  import("./LiveComponentPlayground").then((module) => ({
    default: module.LiveComponentPlayground,
  })),
);

export function ComponentPlayground({ code }: { code: string }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-surface px-6 py-8 text-center">
        <p className="text-sm font-medium">Try the component live</p>
        <p className="max-w-md text-xs leading-5 text-foreground-secondary">
          Load the interactive editor when you need to experiment with the JSX.
        </p>
        <Button onClick={() => setIsOpen(true)}>Load interactive playground</Button>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div role="status" aria-live="polite" className="flex min-h-40 items-center justify-center rounded-xl border border-border text-sm text-foreground-secondary">
          Loading interactive playground…
        </div>
      }
    >
      <LiveComponentPlayground code={code} />
    </Suspense>
  );
}
