import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("The application encountered an unexpected error.", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground"
          role="alert"
        >
          <section className="w-full max-w-md text-center">
            <p className="text-sm font-medium text-foreground-secondary">Unexpected error</p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">
              This page couldn’t load
            </h1>
            <p className="mt-3 text-sm leading-6 text-foreground-secondary">
              Something went wrong while displaying this page. Reload to try again.
            </p>
            <button
              className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              onClick={() => window.location.reload()}
              type="button"
            >
              Reload page
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
