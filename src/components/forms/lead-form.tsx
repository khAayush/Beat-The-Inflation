"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { leadSchema, type LeadFormValues } from "@/lib/validators";
import { createLead } from "@/lib/actions/public";
import { US_STATES } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, Label } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";

const INTEREST_OPTIONS = [
  { value: "IUL", label: "Indexed Universal Life" },
  { value: "ANNUITIES", label: "Annuities" },
  { value: "WEALTH_TRANSFER", label: "Wealth transfer" },
  { value: "NOT_SURE", label: "Not sure yet" },
] as const;

const TIME_OPTIONS = ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–6)", "Any time"];

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { interests: [], consent: false, company: "" },
  });

  async function onSubmit(values: LeadFormValues) {
    setServerError(null);
    const result = await createLead(values);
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
        <h3 className="font-display text-xl font-semibold text-ink">Thank you — we received it</h3>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
          A licensed professional will reach out within one business day. In the meantime, feel
          free to explore our resources and tools.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot field — hidden from real users, attractive to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="lead-company">Company</label>
        <input id="lead-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="lead-name" required error={errors.fullName?.message}>
          <Input
            id="lead-name"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
        </Field>
        <Field label="Email address" htmlFor="lead-email" required error={errors.email?.message}>
          <Input
            id="lead-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field label="Phone number" htmlFor="lead-phone" error={errors.phone?.message}>
          <Input id="lead-phone" type="tel" autoComplete="tel" {...register("phone")} />
        </Field>
        <Field
          label="State of residence"
          htmlFor="lead-state"
          required
          error={errors.state?.message}
          hint="Required so a properly licensed professional contacts you"
        >
          <Select id="lead-state" aria-invalid={!!errors.state} defaultValue="" {...register("state")}>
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
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-ink">
          I&apos;m interested in
          <span aria-hidden="true" className="ml-0.5 text-danger">
            *
          </span>
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {INTEREST_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2.5 rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-ink-muted transition-colors hover:bg-surface-2"
            >
              <Checkbox value={opt.value} {...register("interests")} />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.interests && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-danger">
            {errors.interests.message}
          </p>
        )}
      </fieldset>

      <Field label="Best time to contact" htmlFor="lead-besttime" error={errors.bestTime?.message}>
        <Select id="lead-besttime" defaultValue="" {...register("bestTime")}>
          <option value="">No preference</option>
          {TIME_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Message or questions" htmlFor="lead-message" error={errors.message?.message}>
        <Textarea
          id="lead-message"
          placeholder="What would you like to understand better?"
          {...register("message")}
        />
      </Field>

      <div className="rounded-lg border border-border bg-surface-2 p-4">
        <div className="flex items-start gap-3">
          <Checkbox id="lead-consent" aria-invalid={!!errors.consent} {...register("consent")} className="mt-0.5" />
          <Label htmlFor="lead-consent" className="cursor-pointer text-sm font-normal leading-relaxed text-ink-muted">
            I agree to be contacted by a licensed professional affiliated with Beat The Inflation
            (BTI). I understand this is not an application for insurance and that I can opt out at
            any time.
            <span aria-hidden="true" className="ml-0.5 text-danger">
              *
            </span>
          </Label>
        </div>
        {errors.consent && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-danger">
            {errors.consent.message}
          </p>
        )}
      </div>

      {serverError && (
        <Alert variant="danger" title="Could not submit">
          {serverError}
        </Alert>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
        {isSubmitting ? "Sending…" : "Send my request"}
      </Button>

      <DisclaimerNote variant="contact" />
    </form>
  );
}
