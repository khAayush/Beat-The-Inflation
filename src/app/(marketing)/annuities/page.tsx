import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, Lock, ShieldCheck, Timer } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBand } from "@/components/sections/cta-band";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Annuities for Retirement Income, Explained",
  description:
    "Fixed, fixed indexed, variable, and MYGA annuities in plain language — guarantees, surrender charges, riders, and the questions to ask. Education from Beat The Inflation.",
};

const TYPES = [
  {
    name: "Fixed",
    tag: "Simplest",
    description:
      "A declared interest rate guaranteed by the insurer, similar in feel to a CD. Predictable growth, no market exposure, modest rates.",
  },
  {
    name: "Fixed Indexed (FIA)",
    tag: "Floor + cap",
    description:
      "Interest credits linked to an index with a floor (often 0%) and a cap or participation rate. No direct market losses; limited upside.",
  },
  {
    name: "Variable",
    tag: "Market exposure",
    description:
      "Funds are invested in subaccounts that can gain or lose value. Often paired with optional income guarantees that carry ongoing fees.",
  },
  {
    name: "MYGA",
    tag: "Rate lock",
    description:
      "Multi-Year Guaranteed Annuity: a fixed rate locked for a set term, typically 3–7 years. The annuity world's answer to a long CD ladder.",
  },
];

const BENEFITS = [
  {
    icon: Banknote,
    title: "Income you can't outlive",
    description:
      "Annuitization or income riders can convert savings into lifetime payments — the core problem annuities exist to solve.",
  },
  {
    icon: ShieldCheck,
    title: "Principal protection",
    description:
      "Fixed and indexed designs shield principal from market losses, backed by the carrier's claims-paying ability.",
  },
  {
    icon: Lock,
    title: "Tax deferral",
    description:
      "Growth inside an annuity is tax-deferred until withdrawal — useful once other tax-advantaged space is full.",
  },
  {
    icon: Timer,
    title: "Predictability",
    description:
      "Known rates, known income, known timelines. For the part of a plan that must not surprise you, predictability is the product.",
  },
];

const FAQS = [
  {
    question: "What are surrender charges?",
    answer:
      "Most deferred annuities impose a charge if you withdraw more than a free amount (often 10% per year) during the surrender period, commonly 5–10 years. The schedule declines over time. Never commit money to an annuity you may need before the schedule ends.",
  },
  {
    question: "What happens to my annuity when I die?",
    answer:
      "It depends on the contract and payout election. Deferred annuities typically pay remaining value to named beneficiaries directly, bypassing probate. Some lifetime income elections end at death unless a period-certain or joint option was chosen — a detail worth confirming in writing.",
  },
  {
    question: "How are annuities taxed?",
    answer:
      "Growth is tax-deferred. Withdrawals of gains are taxed as ordinary income, and withdrawals before 59½ may face a 10% federal penalty. Annuities funded with IRA money follow IRA rules. A tax professional should review any sizable decision.",
  },
  {
    question: "Are the guarantees actually guaranteed?",
    answer:
      "Guarantees are contractual obligations of the issuing insurance company, backed by its claims-paying ability — not by the FDIC. State guaranty associations provide limited backstops. Carrier financial strength ratings are a legitimate part of due diligence.",
  },
  {
    question: "What's the catch with income riders?",
    answer:
      "Income riders charge an annual fee and their 'roll-up rates' apply to a benefit base used only to calculate income — not money you can walk away with. They can be excellent or expensive depending on design. Ask to see the income amount in dollars, at your age, in writing.",
  },
];

export default function AnnuitiesPage() {
  return (
    <div className="space-y-20 pb-20 sm:space-y-24 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Annuities" }]}
        eyebrow="Education series"
        title="Annuities: trading a lump sum for certainty"
        description="An annuity converts savings into promises — of growth, protection, or lifetime income. The craft is knowing which promise you need and exactly what it costs."
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tools#retirement-income"
            className={buttonVariants({ variant: "brass", size: "lg" })}
          >
            Run the Retirement Income Calculator
          </Link>
          <Link href="/resources?category=annuities" className={buttonVariants({ variant: "on-navy", size: "lg" })}>
            Annuity guides & articles
          </Link>
        </div>
      </PageHero>

      {/* Types */}
      <section aria-labelledby="types-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="types-heading">
          <SectionHeading
            eyebrow="The landscape"
            title="Four types of annuities, one sentence each"
            description="Every annuity is a variation on these four structures. Start by matching the structure to the job."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {TYPES.map((type) => (
            <Card key={type.name}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>{type.name}</CardTitle>
                  <Badge variant="brass">{type.tag}</Badge>
                </div>
                <CardDescription>{type.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="benefits-heading">
            <SectionHeading
              eyebrow="What you're buying"
              title="The benefits — and what funds them"
              description="Every guarantee is paid for somewhere: in caps, fees, surrender periods, or foregone upside. That's not a flaw; it's the deal. Know the deal."
            />
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <item.icon aria-hidden="true" className="size-6 text-brass-strong" />
                  <CardTitle className="mt-2 text-base">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="mt-6">
            <DisclaimerNote variant="products" />
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="compare-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="compare-heading">
          <SectionHeading
            eyebrow="Side by side"
            title="Annuity vs. 401(k) / IRA"
            description="Not competitors — different layers of the same plan. Qualified accounts usually come first; annuities answer the income question those accounts leave open."
          />
        </div>
        <div className="mt-8">
          <ComparisonTable
            caption="Generalized comparison for education; consult a tax professional about your situation."
            columns={["Deferred Annuity", "401(k) / IRA"]}
            rows={[
              { feature: "Primary job", values: ["Convert savings into protected growth or lifetime income", "Accumulate retirement savings with tax advantages"] },
              { feature: "Contribution limits", values: ["None (non-qualified)", "Annual IRS limits"] },
              { feature: "Employer match", values: ["No", "Often — always capture it first"] },
              { feature: "Market risk", values: ["None in fixed/indexed designs", "Yes, by design"] },
              { feature: "Lifetime income option", values: ["Built-in (annuitization or riders)", "Requires separate strategy or purchase"] },
              { feature: "Liquidity", values: ["Limited during surrender period", "Penalties before 59½, loans in some plans"] },
              { feature: "Taxes on growth", values: ["Deferred; ordinary income on gains", "Deferred (traditional) or tax-free (Roth)"] },
            ]}
          />
        </div>
      </section>

      <FaqSection
        title="The fine-print questions"
        description="Surrender charges, beneficiaries, taxes, and what 'guaranteed' really means."
        items={FAQS}
        id="annuity-faq"
      />

      <CtaBand
        title="Will your savings cover the retirement you want?"
        description="Run the numbers in two minutes, then talk through the gaps with someone licensed to explain every option — not just one."
        primaryLabel="Open the income calculator"
        primaryHref="/tools#retirement-income"
        secondaryLabel="Schedule a conversation"
        secondaryHref="/contact#schedule"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="educational" />
      </div>
    </div>
  );
}
