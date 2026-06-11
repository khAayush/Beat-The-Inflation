import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { getDisclosures } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms, Disclosures & Licensing",
  description:
    "Terms of use, required insurance disclosures, testimonial policy, and licensing information for Beat The Inflation (BTI).",
};

const TERMS = [
  {
    title: "Educational purpose",
    body: "All content on this website is general financial education provided by Beat The Inflation (BTI). It does not constitute financial, legal, tax, or investment advice, and it is not an offer, solicitation, or application for any insurance product. Decisions about insurance and retirement products should be made with a licensed professional using carrier-specific materials.",
  },
  {
    title: "No advisory relationship",
    body: "Use of this website, its calculators, or its resources does not create an advisory, fiduciary, or agent–client relationship. BTI does not provide personalized investment advice and does not operate as a registered investment adviser.",
  },
  {
    title: "Hypothetical illustrations",
    body: "Calculators and examples produce hypothetical, simplified illustrations that will differ from the performance of any actual product. They exist to teach concepts, not to project outcomes. No guarantee of future performance is made or implied anywhere on this platform.",
  },
  {
    title: "Product limitations",
    body: "Indexed Universal Life and annuity products involve fees, charges, surrender periods, and eligibility requirements, and may not be suitable for everyone. Guarantees are backed solely by the claims-paying ability of the issuing insurance carrier. Insurance products are not FDIC insured, are not bank guaranteed, and variable products may lose value.",
  },
  {
    title: "Testimonials",
    body: "Testimonials reflect individual experiences with educational consultations, are voluntarily provided, and are uncompensated unless explicitly disclosed. They are not predictions of outcomes or product performance, and they have been reviewed for compliance before publication.",
  },
  {
    title: "Licensing",
    body: `Insurance products discussed on this platform are offered only through professionals holding active licenses in the relevant state. ${siteConfig.licenseLine} A list of states in which affiliated professionals are licensed will be published here before launch.`,
  },
  {
    title: "Intellectual property & acceptable use",
    body: "Content on this site may be shared for personal, non-commercial education with attribution. Scraping, republication for commercial purposes, or use of BTI branding without permission is prohibited.",
  },
  {
    title: "Limitation of liability",
    body: "BTI provides this website “as is.” To the maximum extent permitted by law, BTI is not liable for decisions made in reliance on educational content or hypothetical illustrations. Your sole remedy for dissatisfaction is to discontinue use of the site.",
  },
];

export default async function LegalPage() {
  const disclosures = await getDisclosures();

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Terms & Disclosures" }]}
        eyebrow="Legal"
        title="Terms, Disclosures & Licensing"
        description="The commitments behind the content — written to be read, not buried."
      />

      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 lg:px-8">
        <p className="text-sm text-ink-faint">
          Last updated: June 2026 · Placeholder pending legal and compliance review
        </p>

        <h2 className="mt-10 font-display text-2xl font-semibold text-ink">Terms of use</h2>
        <div className="mt-6 space-y-8">
          {TERMS.map((t) => (
            <section key={t.title} aria-label={t.title}>
              <h3 className="text-lg font-semibold text-ink">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{t.body}</p>
            </section>
          ))}
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold text-ink">
          Standing disclosures
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          These disclosures appear across the platform and are managed through the compliance
          workflow in the BTI admin portal.
        </p>
        <div className="mt-6 space-y-4">
          {disclosures.map((d) => (
            <div key={d.key} className="rounded-xl border border-border bg-surface p-5">
              <p className="font-semibold text-ink">{d.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
