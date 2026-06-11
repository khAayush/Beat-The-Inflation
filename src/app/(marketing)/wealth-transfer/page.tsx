import type { Metadata } from "next";
import Link from "next/link";
import { FileSignature, Landmark, Scale, Users } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBand } from "@/components/sections/cta-band";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Generational Wealth Transfer, Explained",
  description:
    "How families pass wealth intentionally: life insurance as a transfer vehicle, beneficiary design, trust basics, and the dollar's journey across generations.",
};

const STRATEGIES = [
  {
    icon: Landmark,
    title: "Life insurance as the bridge",
    description:
      "Death benefits are generally income-tax-free to beneficiaries, bypass probate, and arrive as liquidity precisely when an estate needs it most.",
  },
  {
    icon: FileSignature,
    title: "Beneficiary design",
    description:
      "Beneficiary forms override wills. Keeping primaries and contingents current — and never naming minors directly — prevents the most common transfer failures.",
  },
  {
    icon: Scale,
    title: "Trust basics (ILITs)",
    description:
      "An irrevocable life insurance trust can keep a death benefit outside a taxable estate and add control over timing. Strictly attorney territory — we cover the concepts so the legal conversation is productive.",
  },
  {
    icon: Users,
    title: "The family conversation",
    description:
      "The least technical strategy is the most neglected: heirs who understand the plan, the values behind it, and where the documents live.",
  },
];

const JOURNEY = [
  {
    generation: "Generation 1",
    title: "Earns and protects",
    body: "A dollar earned is taxed once, then protected. Coverage replaces income; savings compound tax-advantaged where possible.",
  },
  {
    generation: "Transfer",
    title: "Crosses the bridge",
    body: "At death, the insurance benefit passes income-tax-free to named beneficiaries — no probate, no forced asset sales, weeks not months.",
  },
  {
    generation: "Generation 2",
    title: "Starts ahead",
    body: "Heirs receive liquidity plus the playbook: debts cleared, education funded, and a pattern to repeat rather than a mess to untangle.",
  },
  {
    generation: "Generation 3",
    title: "Compounds the head start",
    body: "Wealth that survives two transfers is rare — families that manage it treat education and structure as part of the inheritance.",
  },
];

const FAQS = [
  {
    question: "Why is life insurance so common in wealth transfer planning?",
    answer:
      "Three structural reasons: death benefits are generally free of federal income tax to beneficiaries, they bypass probate when beneficiaries are named, and they create cash exactly when an estate needs liquidity. Few other assets combine all three.",
  },
  {
    question: "Do I need a trust?",
    answer:
      "Many families don't; some absolutely do. Blended families, minor or special-needs beneficiaries, taxable estates, and business interests are the classic triggers. Trust drafting requires an estate planning attorney — our role is education so that meeting is efficient.",
  },
  {
    question: "What's wrong with leaving everything through my will?",
    answer:
      "Wills go through probate, which is public, can take months, and doesn't control assets with beneficiary designations anyway. A coherent plan aligns the will, the beneficiary forms, and any trusts so they don't contradict each other.",
  },
  {
    question: "How do inherited retirement accounts fit in?",
    answer:
      "Most non-spouse heirs must empty inherited IRAs/401(k)s within 10 years, often at their peak earning (and tax) years. That tax drag is one reason some families reposition a slice of IRA money toward life insurance over time — a strategy with real trade-offs that deserves professional analysis.",
  },
];

export default function WealthTransferPage() {
  return (
    <div className="space-y-20 pb-20 sm:space-y-24 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Wealth Transfer" }]}
        eyebrow="Education series"
        title="Wealth that outlives you, on purpose"
        description="Roughly 70% of family wealth fails to survive the second generation — rarely because of markets, usually because of missing structure. This is the structure."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#schedule" className={buttonVariants({ variant: "brass", size: "lg" })}>
            Build Your Family&apos;s Legacy Plan
          </Link>
          <Link
            href="/resources?category=wealth-transfer"
            className={buttonVariants({ variant: "on-navy", size: "lg" })}
          >
            Wealth transfer articles
          </Link>
        </div>
      </PageHero>

      {/* Strategies */}
      <section aria-labelledby="strategies-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="strategies-heading">
          <SectionHeading
            eyebrow="The toolkit"
            title="Four strategies most families should understand"
            description="None of these require wealth-manager money. They require intention, paperwork, and occasionally a good attorney."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {STRATEGIES.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <item.icon aria-hidden="true" className="size-6 text-brass-strong" />
                <CardTitle className="mt-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Dollar journey infographic */}
      <section aria-labelledby="journey-heading" className="bg-navy-deep py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="journey-heading" className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brass">
              The dollar&apos;s journey
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-on-navy sm:text-4xl">
              How one protected dollar crosses generations
            </h2>
            <p className="mt-3 leading-relaxed text-on-navy-muted">
              The mechanics of a deliberate transfer, step by step. The compounding is financial;
              the discipline is cultural.
            </p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((step, i) => (
              <li key={step.title} className="relative rounded-xl border border-on-navy-muted/20 bg-navy p-6">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-6 flex size-7 items-center justify-center rounded-full bg-brass font-display text-sm font-bold text-navy-deep"
                >
                  {i + 1}
                </span>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brass">
                  {step.generation}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-on-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-on-navy-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-xs text-on-navy-muted/80">
            Conceptual illustration for education. Tax treatment depends on current law, ownership
            structure, and individual circumstances.
          </p>
        </div>
      </section>

      {/* Best practices */}
      <section aria-labelledby="practices-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div id="practices-heading">
            <SectionHeading
              eyebrow="Do this first"
              title="Beneficiary best practices"
              description="The highest-leverage 20 minutes in estate planning. No attorney required for the review itself."
            />
            <Link
              href="/resources/beneficiary-designation-checkup"
              className={buttonVariants({ variant: "outline", className: "mt-6" })}
            >
              Read the full checklist
            </Link>
          </div>
          <ul className="space-y-3">
            {[
              "Confirm primary and contingent beneficiaries on every policy and account — contingents are the most common gap.",
              "Re-check after every marriage, divorce, birth, or death. Outdated ex-spouse designations are a recurring courtroom story.",
              "Never name minors directly; use trusts or custodial arrangements so a court doesn't control the money.",
              "Avoid routing proceeds through 'my estate' — it usually forfeits probate avoidance.",
              "Tell someone where the documents live. A perfect plan nobody can find is not a plan.",
            ].map((item, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-ink-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass-soft text-xs font-bold text-brass-strong"
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        title="Wealth transfer questions"
        description="Trusts, probate, inherited accounts, and why structure beats size."
        items={FAQS}
        id="wealth-faq"
      />

      <CtaBand
        title="Build your family's legacy plan — talk to us"
        description="One conversation to map what you have, what you intend, and which gaps would surprise your heirs. Educational, free, and yours to act on anywhere."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="educational">
          This page is general education about wealth transfer concepts and is not legal, tax, or
          financial advice. Trusts and estate strategies require a qualified attorney; tax outcomes
          depend on current law and individual circumstances. Beat The Inflation (BTI) does not
          provide legal services.
        </DisclaimerNote>
      </div>
    </div>
  );
}
