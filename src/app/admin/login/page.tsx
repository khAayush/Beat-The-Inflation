import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-deep px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-lg bg-brass font-display text-lg font-bold text-navy-deep"
          >
            BTI
          </span>
          <div>
            <h1 className="font-display text-2xl font-semibold text-on-navy">
              Beat The Inflation
            </h1>
            <p className="mt-1 text-sm text-on-navy-muted">Admin & compliance portal</p>
          </div>
        </div>

        <div className="rounded-2xl border border-on-navy-muted/20 bg-surface p-6 shadow-card-lg sm:p-8">
          <LoginForm />
          <div className="mt-6 rounded-lg bg-surface-2 p-4 text-xs leading-relaxed text-ink-muted">
            <p className="font-semibold text-ink">Demo credentials (after seeding)</p>
            <ul className="mt-1.5 space-y-0.5">
              <li>Admin — admin@bti.example</li>
              <li>Editor — editor@bti.example</li>
              <li>Compliance — compliance@bti.example</li>
            </ul>
            <p className="mt-1.5">Password for all three: see SEED_USER_PASSWORD in .env</p>
          </div>
        </div>

        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-on-navy-muted transition-colors hover:text-on-navy">
            ← Back to the public site
          </Link>
        </p>
      </div>
    </main>
  );
}
