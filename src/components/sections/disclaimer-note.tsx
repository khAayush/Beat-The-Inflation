import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Reusable compliance disclaimer. Variants cover the recurring contexts:
 * education pages, calculators, and contact/lead surfaces.
 */
const COPY = {
  educational:
    "This page is general financial education from Beat The Inflation (BTI). It is not financial, legal, or tax advice, and it is not an offer or application for insurance. Product details vary by carrier, state, and policy design — consult a licensed professional about your situation.",
  calculator:
    "Results are hypothetical illustrations and not guarantees of future performance. Calculations use simplified assumptions that will differ from any actual product, including fees, charges, and surrender periods. Speak with a licensed professional for a personalized analysis.",
  contact:
    "Submitting this form does not create an advisory relationship and is not an application for insurance. A licensed professional will follow up for educational purposes; your information is never sold to third parties.",
  products:
    "Indexed Universal Life and annuity products involve fees, charges, and surrender periods, and may not be suitable for everyone. Guarantees are backed solely by the claims-paying ability of the issuing carrier. Insurance products are not FDIC insured and are not bank guaranteed.",
} as const;

export function DisclaimerNote({
  variant = "educational",
  className,
  children,
}: {
  variant?: keyof typeof COPY;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <aside
      aria-label="Important disclosure"
      className={cn(
        "flex gap-3 rounded-lg border border-brass/30 bg-brass-soft p-4",
        className,
      )}
    >
      <ShieldCheck aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-brass-strong" />
      <div className="text-xs leading-relaxed text-ink-muted">
        <p className="mb-0.5 font-semibold uppercase tracking-wider text-brass-strong">
          Important disclosure
        </p>
        <p>{children ?? COPY[variant]}</p>
      </div>
    </aside>
  );
}

export function EducationalTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-brass/30 bg-brass-soft px-3 py-1 text-xs font-medium text-brass-strong",
        className,
      )}
    >
      <ShieldCheck aria-hidden="true" className="size-3.5" />
      Educational — not financial advice
    </span>
  );
}
