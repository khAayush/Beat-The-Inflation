"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-danger">
          Something went wrong
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
          An unexpected error occurred
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The issue has been logged. You can try again — if it persists, the database connection
          is the usual suspect in local development.
        </p>
        {error.digest && (
          <p className="mt-2 text-xs text-ink-faint">Reference: {error.digest}</p>
        )}
        <Button className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  );
}
