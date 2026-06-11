"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { appointmentSchema, type AppointmentFormValues } from "@/lib/validators";
import { createAppointmentRequest } from "@/lib/actions/public";
import { US_STATES } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, Label } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";

const TOPICS = [
  "Indexed Universal Life (IUL)",
  "Annuities & retirement income",
  "Generational wealth transfer",
  "Life insurance needs review",
  "General financial education",
];

const TIME_SLOTS = ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–6)"];

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { consent: false, company: "" },
  });

  async function onSubmit(values: AppointmentFormValues) {
    setServerError(null);
    const result = await createAppointmentRequest(values);
    if (result.ok) {
      setSubmitted(true);
      reset();
    } else {
      setServerError(result.error ?? "Something went wrong. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-xl border border-success/30 bg-success-soft p-10 text-center"
      >
        <CheckCircle2 aria-hidden="true" className="size-10 text-success" />
        <h4 className="font-display text-xl font-semibold text-ink">Request received</h4>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
          We&apos;ll confirm your appointment by email shortly. You&apos;ll get a reminder before
          we meet.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Request another time
        </Button>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="appt-company">Company</label>
        <input id="appt-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="appt-name" required error={errors.name?.message}>
          <Input id="appt-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Email" htmlFor="appt-email" required error={errors.email?.message}>
          <Input
            id="appt-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field label="Phone" htmlFor="appt-phone" error={errors.phone?.message}>
          <Input id="appt-phone" type="tel" autoComplete="tel" {...register("phone")} />
        </Field>
        <Field label="State" htmlFor="appt-state" required error={errors.state?.message}>
          <Select id="appt-state" defaultValue="" aria-invalid={!!errors.state} {...register("state")}>
            <option value="" disabled>
              Select your state…
            </option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="What should we cover?" htmlFor="appt-topic" required error={errors.topic?.message}>
          <Select id="appt-topic" defaultValue="" aria-invalid={!!errors.topic} {...register("topic")}>
            <option value="" disabled>
              Choose a topic…
            </option>
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Preferred date" htmlFor="appt-date" error={errors.preferredDate?.message}>
            <Input id="appt-date" type="date" min={today} {...register("preferredDate")} />
          </Field>
          <Field label="Time" htmlFor="appt-time" error={errors.preferredTime?.message}>
            <Select id="appt-time" defaultValue="" {...register("preferredTime")}>
              <option value="">Any</option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </div>

      <Field label="Anything we should know beforehand?" htmlFor="appt-notes" error={errors.notes?.message}>
        <Textarea id="appt-notes" {...register("notes")} />
      </Field>

      <div className="flex items-start gap-3 rounded-lg border border-border bg-surface-2 p-4">
        <Checkbox id="appt-consent" aria-invalid={!!errors.consent} {...register("consent")} className="mt-0.5" />
        <Label htmlFor="appt-consent" className="cursor-pointer text-sm font-normal leading-relaxed text-ink-muted">
          I agree to be contacted by a licensed professional affiliated with BTI to confirm this
          appointment. This is not an application for insurance.
          <span aria-hidden="true" className="ml-0.5 text-danger">
            *
          </span>
        </Label>
      </div>
      {errors.consent && (
        <p role="alert" className="text-xs font-medium text-danger">
          {errors.consent.message}
        </p>
      )}

      {serverError && (
        <Alert variant="danger" title="Could not submit">
          {serverError}
        </Alert>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
        {isSubmitting ? "Sending…" : "Request appointment"}
      </Button>
    </form>
  );
}
