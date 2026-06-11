import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass-strong">
            404 — Page not found
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            This page didn&apos;t compound
          </h1>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-muted">
            The page you&apos;re looking for moved, never existed, or lost its purchasing power.
            The education, however, is all still here.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className={buttonVariants({ variant: "primary" })}>
              Back to home
            </Link>
            <Link href="/resources" className={buttonVariants({ variant: "outline" })}>
              Browse resources
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
