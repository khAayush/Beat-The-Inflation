import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { LeadForm } from "@/components/forms/lead-form";
import { SchedulerSection } from "@/components/forms/scheduler-section";
import { siteConfig } from "@/lib/site";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & Schedule a Conversation",
  description:
    "Ask a question or schedule a free educational consultation with a licensed professional affiliated with Beat The Inflation. No pressure, no obligation.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phone = settings["contact.phone"];
  const email = settings["contact.email"];

  const CONTACT_DETAILS = [
    { icon: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/[^0-9+]/g, "")}` },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: MapPin, label: "Office", value: siteConfig.contact.address },
    { icon: Clock, label: "Hours", value: siteConfig.contact.hours },
  ];
  return (
    <div className="space-y-16 pb-20 sm:space-y-20 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Start the conversation"
        title="Questions first. Always."
        description="Whether you want a specific answer or a full educational session, this is the door. A licensed professional responds within one business day."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Reach us directly"
              title="Contact details"
              description="Prefer the form? It routes to the same humans — just with better context."
            />
            <ul className="space-y-3">
              {CONTACT_DETAILS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 shadow-card"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-navy-soft text-navy dark:text-on-navy">
                    <item.icon aria-hidden="true" className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block font-medium text-ink transition-colors hover:text-brass-strong"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-medium text-ink">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <DisclaimerNote variant="contact" />
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">Tell us what you need</h2>
            <p className="mt-1.5 mb-6 text-sm text-ink-muted">
              Required fields are marked with <span className="text-danger">*</span>. Your state of
              residence ensures a properly licensed professional follows up.
            </p>
            <LeadForm />
          </div>
        </div>
      </section>

      <section id="schedule" aria-labelledby="schedule-heading" className="scroll-mt-24 bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div id="schedule-heading">
            <SectionHeading
              eyebrow="Free consultation"
              title="Schedule a conversation"
              description="30–45 minutes, education-first, and yours to use however helps — bring statements, illustrations someone else showed you, or just questions."
              align="center"
            />
          </div>
          <div className="mt-10">
            <SchedulerSection />
          </div>
        </div>
      </section>
    </div>
  );
}
