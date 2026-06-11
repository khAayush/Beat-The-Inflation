import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUp, Minus, ShieldCheck, TrendingUp, Umbrella } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBand } from "@/components/sections/cta-band";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Indexed Universal Life (IUL), Explained",
  description:
    "How IUL works in plain language: index crediting, caps, floors, participation rates, costs, and who it tends to fit. Education from Beat The Inflation.",
};

const MECHANICS = [
  {
    icon: ArrowDown,
    title: "The floor",
    description:
      "The minimum credited rate, commonly 0%. In a year the index falls, your credited interest doesn't go negative — though policy charges still apply.",
  },
  {
    icon: ArrowUp,
    title: "The cap",
    description:
      "The maximum credited rate. If the cap is 10% and the index gains 18%, the policy credits 10%. Caps can be adjusted by the carrier within contract limits.",
  },
  {
    icon: Minus,
    title: "Participation rate",
    description:
      "The share of index growth you receive. A 50% participation rate on a 12% index year credits 6%. Some designs use participation instead of (or with) caps.",
  },
];

const BENEFITS = [
  {
    icon: Umbrella,
    title: "A death benefit, first",
    description:
      "IUL is life insurance. The income-tax-free death benefit is the foundation everything else is built on — and the reason costs exist.",
  },
  {
    icon: TrendingUp,
    title: "Tax-deferred cash value",
    description:
      "Cash value grows tax-deferred, and policy loans/withdrawals can provide tax-advantaged access when the policy is properly designed and funded.",
  },
  {
    icon: ShieldCheck,
    title: "Living benefit riders",
    description:
      "Many policies offer riders that accelerate the death benefit for chronic, critical, or terminal illness — protection you can use while alive.",
  },
];

const SCENARIOS = [
  {
    title: "The young family",
    body: "Parents in their mid-30s with two kids need permanent protection and want long-horizon, tax-advantaged growth alongside their 401(k)s. A max-funded IUL sized to their budget covers the protection need while building accessible cash value.",
  },
  {
    title: "The business owner",
    body: "A 45-year-old owner uses IUL for key-person protection and as a supplemental retirement bucket that isn't correlated to the business. The death benefit also anchors a buy-sell agreement.",
  },
  {
    title: "The late accumulator",
    body: "A 52-year-old with maxed-out retirement accounts wants another tax-advantaged vehicle. Whether IUL beats a taxable brokerage account here depends heavily on health, fees, and funding discipline — exactly the comparison worth running.",
  },
];

const FAQS = [
  {
    question: "Is IUL an investment?",
    answer:
      "No. IUL is a life insurance product. Its cash value earns interest credits linked to an index, but you are never invested in the market, and insurance regulations prohibit marketing it as an investment. Think of it as insurance with a tax-advantaged savings component.",
  },
  {
    question: "Can I lose money in an IUL?",
    answer:
      "The crediting floor (often 0%) protects against negative index credits, but policy charges are deducted every year regardless. In prolonged flat markets or underfunded policies, cash value can decline and policies can lapse. Funding level and design matter enormously.",
  },
  {
    question: "What do IUL policies cost?",
    answer:
      "Costs typically include premium loads, monthly per-unit charges, policy fees, and the cost of insurance, which rises with age. A well-designed illustration shows all of them. If someone can't walk you through the expense pages, keep asking.",
  },
  {
    question: "How is IUL different from a 401(k)?",
    answer:
      "A 401(k) is a tax-qualified investment account, usually with employer matching — generally the first dollar of long-term saving goes there. IUL is insurance with different tax treatment, no contribution limits tied to income, and a death benefit. They solve different problems and often coexist.",
  },
  {
    question: "What happens if I stop paying premiums?",
    answer:
      "Flexible premiums are a feature of universal life, but charges continue. If cash value can't cover them, the policy lapses — potentially with tax consequences if loans are outstanding. Sustainable funding is the single biggest driver of IUL outcomes.",
  },
];

export default function IulPage() {
  return (
    <div className="space-y-20 pb-20 sm:space-y-24 sm:pb-28">
      <PageHero
        crumbs={[{ label: "IUL Education" }]}
        eyebrow="Education series"
        title="Indexed Universal Life, without the fog"
        description="IUL is one of the most discussed — and most misunderstood — products in personal finance. Here's how it actually works, what it costs, and who it tends to fit."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/tools#iul-growth" className={buttonVariants({ variant: "brass", size: "lg" })}>
            Try the IUL Growth Estimator
          </Link>
          <Link href="/tools#iul-quiz" className={buttonVariants({ variant: "on-navy", size: "lg" })}>
            Take the 5-question fit quiz
          </Link>
        </div>
      </PageHero>

      {/* What is IUL */}
      <section aria-labelledby="what-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div id="what-heading">
              <SectionHeading
                eyebrow="The basics"
                title="What is Indexed Universal Life?"
              />
            </div>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                IUL is <strong className="text-ink">permanent life insurance</strong> with a cash
                value account. Instead of a fixed interest rate, the cash value earns credits
                linked to the performance of a market index — most commonly the S&amp;P 500.
              </p>
              <p>
                The key phrase is <strong className="text-ink">linked to</strong>. Your money is
                never in the market. The carrier uses a portion of your premium to buy options on
                the index, which funds the upside credits, while the floor protects against
                negative crediting years.
              </p>
              <p>
                That structure produces IUL&apos;s signature trade: you give up some of the
                market&apos;s best years (the cap) in exchange for skipping the worst ones (the
                floor).
              </p>
            </div>
          </div>

          {/* Crediting diagram, built from solid UI surfaces */}
          <div
            role="img"
            aria-label="Diagram: in an up 18% index year a 10% cap credits 10%; in a down 12% year a 0% floor credits 0%; in an up 6% year the full 6% is credited."
            className="rounded-2xl border border-border bg-surface p-6 shadow-card"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-strong">
              One policy, three index years
            </p>
            <div className="mt-5 space-y-5">
              {[
                { year: "Index +18%", credit: "+10%", note: "Capped at 10%", tone: "cap" },
                { year: "Index −12%", credit: "0%", note: "Floor holds at 0%", tone: "floor" },
                { year: "Index +6%", credit: "+6%", note: "Within cap — full credit", tone: "full" },
              ].map((row) => (
                <div key={row.year} className="flex items-center justify-between gap-4 rounded-lg bg-surface-2 p-4">
                  <div>
                    <p className="text-sm font-medium text-ink">{row.year}</p>
                    <p className="text-xs text-ink-faint">{row.note}</p>
                  </div>
                  <p
                    className={
                      "font-display text-2xl font-semibold " +
                      (row.tone === "floor" ? "text-ink-muted" : "text-success")
                    }
                  >
                    {row.credit}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-ink-faint">
              Hypothetical crediting with a 0% floor and 10% cap, before policy charges.
            </p>
          </div>
        </div>
      </section>

      {/* Mechanics */}
      <section aria-labelledby="mechanics-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="mechanics-heading">
            <SectionHeading
              eyebrow="How crediting works"
              title="Three levers decide what you earn"
              description="Every IUL contract defines these numbers — and the carrier can usually adjust them within limits. Always ask for current and guaranteed-minimum values."
            />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {MECHANICS.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <item.icon aria-hidden="true" className="size-6 text-brass-strong" />
                  <CardTitle className="mt-2">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="benefits-heading">
          <SectionHeading
            eyebrow="Why people use it"
            title="The benefits — stated honestly"
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {BENEFITS.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <item.icon aria-hidden="true" className="size-6 text-brass-strong" />
                <CardTitle className="mt-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <DisclaimerNote variant="products" />
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="compare-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="compare-heading">
          <SectionHeading
            eyebrow="Side by side"
            title="IUL vs. Whole Life vs. Term"
            description="Different tools for different jobs. The right answer depends on what you need the coverage to do, for how long, and at what cost."
          />
        </div>
        <div className="mt-8">
          <ComparisonTable
            caption="Generalized comparison for education; specific products vary by carrier and state."
            columns={["Indexed Universal Life", "Whole Life", "Term Life"]}
            highlightColumn={0}
            rows={[
              { feature: "Duration", values: ["Lifetime (if funded)", "Lifetime", "10–30 year term"] },
              { feature: "Cash value", values: ["Yes — index-linked credits", "Yes — guaranteed schedule + dividends", "None"] },
              { feature: "Growth potential", values: ["Moderate, capped upside", "Low-moderate, predictable", "N/A"] },
              { feature: "Downside protection", values: ["Crediting floor (often 0%)", "Contractual guarantees", "N/A"] },
              { feature: "Premium flexibility", values: ["Flexible within limits", "Fixed and required", "Fixed, low"] },
              { feature: "Typical cost for same coverage", values: ["Moderate–high", "Highest", "Lowest"] },
              { feature: "Best understood as", values: ["Protection + tax-advantaged flexibility", "Protection + forced certainty", "Pure protection, maximum efficiency"] },
            ]}
          />
        </div>
      </section>

      {/* Scenarios */}
      <section aria-labelledby="scenarios-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="scenarios-heading">
            <SectionHeading
              eyebrow="Real-world shapes"
              title="Three situations where IUL gets discussed"
              description="Composite, hypothetical scenarios — not recommendations. Notice that in each one the starting point is a need, not a product."
            />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SCENARIOS.map((s) => (
              <Card key={s.title}>
                <CardHeader>
                  <CardTitle>{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 text-sm leading-relaxed text-ink-muted">
                  {s.body}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        title="IUL questions, answered straight"
        description="The questions families actually ask — including the uncomfortable ones."
        items={FAQS}
        id="iul-faq"
      />

      <CtaBand
        title="See what the numbers could look like"
        description="Run the IUL Growth Estimator with your own figures, then bring the output to a free conversation. We'll stress-test it together."
        primaryLabel="Open the estimator"
        primaryHref="/tools#iul-growth"
        secondaryLabel="Schedule a conversation"
        secondaryHref="/contact#schedule"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="educational" />
      </div>
    </div>
  );
}
