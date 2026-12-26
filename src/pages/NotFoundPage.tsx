import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <section className="rounded-xl border border-border bg-surface px-6 py-10 text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-foreground-tertiary">404</p>
        <h2 className="mt-2 text-lg font-semibold">We couldn’t find that page</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-foreground-secondary">Check the address or return to the design system overview.</p>
        <Link to="/" className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          <ArrowLeft aria-hidden="true" size={16} /> Back to overview
        </Link>
      </section>
    </main>
  );
}
