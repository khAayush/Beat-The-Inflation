import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaBand({
  title,
  description,
  primaryLabel = "Schedule a Conversation",
  primaryHref = "/contact#schedule",
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-navy-deep px-6 py-12 sm:px-12 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-on-navy sm:text-3xl">
              {title}
            </h2>
            {description && (
              <p className="mt-3 leading-relaxed text-on-navy-muted">{description}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={primaryHref} className={buttonVariants({ variant: "brass", size: "lg" })}>
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className={cn(buttonVariants({ variant: "on-navy", size: "lg" }))}
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
        <p className="mt-6 text-xs text-on-navy-muted/80">
          Educational conversations only — never a sales script, never an obligation.
        </p>
      </div>
    </section>
  );
}
