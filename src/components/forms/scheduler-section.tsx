import { CalendarClock } from "lucide-react";
import { AppointmentForm } from "@/components/forms/appointment-form";

/**
 * Scheduler adapter.
 *
 * When NEXT_PUBLIC_SCHEDULER_EMBED_URL is set (e.g. a Calendly event URL),
 * the third-party scheduler is embedded. Otherwise we render a fully
 * functional native appointment-request flow backed by the database —
 * a working local default rather than a dead placeholder.
 */
export function SchedulerSection() {
  const embedUrl = process.env.NEXT_PUBLIC_SCHEDULER_EMBED_URL;

  if (embedUrl) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <iframe
          src={embedUrl}
          title="Schedule an appointment"
          className="h-[680px] w-full"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-card sm:p-8">
      <div className="mb-6 flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-navy-soft text-navy dark:text-on-navy">
          <CalendarClock aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">
            Request a consultation time
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            Tell us when works for you and we&apos;ll confirm by email — usually within one
            business day. Conversations are educational and free.
          </p>
        </div>
      </div>
      <AppointmentForm />
    </div>
  );
}
