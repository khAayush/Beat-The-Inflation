import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Beat The Inflation (BTI) collects, uses, and protects your information — and the choices you have.",
};

const SECTIONS = [
  {
    title: "1. What we collect",
    body: [
      "Information you provide directly: name, email address, phone number, state of residence, areas of interest, and any message you include when submitting a contact, lead, or appointment form.",
      "Information collected automatically: standard web logs and, where enabled, privacy-respecting analytics (page views, approximate region, device type). We do not collect Social Security numbers, bank details, or other sensitive financial account data through this website.",
    ],
  },
  {
    title: "2. How we use it",
    body: [
      "To respond to your inquiry and connect you with a licensed professional appropriate for your state of residence.",
      "To send educational content you've requested, confirm and remind you of appointments, and improve the usefulness of this site.",
      "We do not sell your personal information to third parties. Lead information is used solely for follow-up by professionals affiliated with Beat The Inflation (BTI).",
    ],
  },
  {
    title: "3. Who we share it with",
    body: [
      "Licensed professionals affiliated with BTI who respond to your request; service providers that operate this website (hosting, scheduling, email delivery) under contractual confidentiality; and authorities where legally required.",
    ],
  },
  {
    title: "4. Cookies & analytics",
    body: [
      "We use strictly necessary cookies for site functionality (such as remembering your theme preference and authenticating administrators). Where marketing or analytics cookies are introduced, a consent banner will allow you to accept or decline them, and declining will not affect site functionality.",
    ],
  },
  {
    title: "5. Data retention",
    body: [
      "Lead and inquiry records are retained while relevant to an active relationship or as required by insurance record-keeping regulations, then deleted or anonymized. You may request deletion at any time (see Section 6).",
    ],
  },
  {
    title: "6. Your rights",
    body: [
      `You may request access to, correction of, or deletion of your personal information by emailing ${siteConfig.contact.email}. Residents of states with comprehensive privacy laws (including California) may exercise the rights those laws provide; we honor verified requests regardless of your state.`,
    ],
  },
  {
    title: "7. Security",
    body: [
      "All traffic is encrypted in transit (HTTPS). Form submissions are stored in access-controlled systems limited to authorized staff. No method of transmission or storage is perfectly secure, and we encourage you not to include sensitive financial details in free-text messages.",
    ],
  },
  {
    title: "8. Changes & contact",
    body: [
      `This policy may be updated as the platform evolves; material changes will be reflected by the “last updated” date below. Questions: ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Privacy Policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        description="Plain language, like everything else here. The short version: we collect only what you give us, we use it to help you, and we never sell it."
      />
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 lg:px-8">
        <p className="text-sm text-ink-faint">Last updated: June 2026 · Placeholder pending legal review</p>
        <div className="mt-8 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title} aria-label={section.title}>
              <h2 className="font-display text-xl font-semibold text-ink">{section.title}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i} className="mt-3 leading-relaxed text-ink-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
