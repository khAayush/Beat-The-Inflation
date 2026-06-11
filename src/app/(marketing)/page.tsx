import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Calculator,
  ChartLine,
  HandCoins,
  Landmark,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/site";
import { getPartners, getPublishedArticles } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/sections/section-heading";
import { CtaBand } from "@/components/sections/cta-band";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { DisclaimerNote, EducationalTag } from "@/components/sections/disclaimer-note";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Beat The Inflation — Financial Education & Legacy Planning" },
  description:
    "Plain-language education on Indexed Universal Life, annuities, and generational wealth transfer. Tools, guides, and free consultations from Beat The Inflation (BTI).",
};

const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: "Protection",
    description: "Coverage that keeps a family's plans intact when life doesn't cooperate.",
  },
  {
    icon: Landmark,
    title: "Tax advantages",
    description: "Understand tax-deferred growth and tax-efficient ways to access value.",
  },
  {
    icon: Banknote,
    title: "Retirement income",
    description: "Strategies for turning savings into income that can outlast the market's moods.",
  },
  {
    icon: Sprout,
    title: "Generational wealth",
    description: "Deliberate structures for passing more of what you built to the people you love.",
  },
];

const PILLARS = [
  {
    href: "/iul",
    title: "Indexed Universal Life",
    description:
      "How index crediting, caps, and floors actually work — and the costs the brochures skip.",
  },
  {
    href: "/annuities",
    title: "Annuities",
    description:
      "Fixed, indexed, and MYGA contracts explained, with the questions to ask before signing.",
  },
  {
    href: "/wealth-transfer",
    title: "Wealth Transfer",
    description:
      "Beneficiary design, trusts, and life insurance as a tax-efficient bridge between generations.",
  },
];

const TOOLS = [
  {
    href: "/tools#iul-growth",
    icon: ChartLine,
    title: "IUL Growth Estimator",
    description: "Project hypothetical cash value across conservative, moderate, and favorable scenarios.",
  },
  {
    href: "/tools#retirement-income",
    icon: HandCoins,
    title: "Retirement Income Calculator",
    description: "See how long your savings could sustain the monthly income you actually want.",
  },
  {
    href: "/tools#insurance-needs",
    icon: Calculator,
    title: "Insurance Needs Calculator",
    description: "A DIME-method estimate of the coverage conversation worth having.",
  },
  {
    href: "/tools#iul-quiz",
    icon: Users,
    title: "Is IUL Right for Me?",
    description: "Five honest questions before anyone shows you an illustration.",
  },
];

const STATS = [
  { value: "15+", label: "Years of combined experience" },
  { value: "2,400+", label: "Families educated" },
  { value: "100+", label: "Partner institutions accessed" },
  { value: "50", label: "States served by licensed pros" },
];

export default async function HomePage() {
  const [partners, featuredArticles] = await Promise.all([
    getPartners(),
    getPublishedArticles({ featuredOnly: true }),
  ]);
  const featuredPartners = partners.filter((p) => p.featured).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1200 Legacy Drive, Suite 400",
      addressLocality: "Dallas",
      addressRegion: "TX",
      postalCode: "75201",
      addressCountry: "US",
    },
  };

  return (
    <div className="space-y-20 pb-20 sm:space-y-28 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-navy-deep">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:px-8">
          <div>
            <EducationalTag className="border-on-navy-muted/30 bg-navy text-on-navy-muted" />
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-on-navy sm:text-5xl lg:text-6xl">
              Protect your family.
              <br />
              Outpace the quiet tax.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-navy-muted">
              Inflation erodes every unprotected dollar. We teach families how Indexed Universal
              Life, annuities, and deliberate legacy planning work — in plain language, before any
              product ever enters the conversation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#schedule" className={buttonVariants({ variant: "brass", size: "lg" })}>
                Schedule a Free Consultation
              </Link>
              <Link href="/iul" className={buttonVariants({ variant: "on-navy", size: "lg" })}>
                Learn How IUL Works
              </Link>
            </div>
            <p className="mt-6 text-sm text-on-navy-muted/80">
              Education first — no pressure, no jargon, no obligation.
            </p>
          </div>

          {/* Composed visual: purchasing-power panel (solid surfaces, no imagery) */}
          <div aria-hidden="true" className="max-lg:hidden">
            <div className="rounded-2xl border border-on-navy-muted/20 bg-navy p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                The cost of waiting
              </p>
              <p className="mt-2 text-sm text-on-navy-muted">
                Purchasing power of $100,000 left in cash at 3% inflation
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { year: "Today", amount: "$100,000", width: "100%" },
                  { year: "In 10 years", amount: "$74,400", width: "74%" },
                  { year: "In 20 years", amount: "$55,400", width: "55%" },
                  { year: "In 30 years", amount: "$41,200", width: "41%" },
                ].map((row) => (
                  <div key={row.year}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="text-on-navy-muted">{row.year}</span>
                      <span className="font-semibold tabular-nums text-on-navy">{row.amount}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-navy-deep">
                      <div className="h-full rounded-full bg-brass" style={{ width: row.width }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-on-navy-muted/20 pt-4 text-xs text-on-navy-muted/80">
                Hypothetical illustration at a constant 3% inflation rate, for education only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value proposition strip */}
      <section aria-labelledby="value-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="value-heading">
          <SectionHeading
            eyebrow="Why families work with BTI"
            title="Four pillars, one goal: money that survives time"
            align="center"
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((item) => (
            <Card key={item.title} className="transition-shadow hover:shadow-card-lg">
              <CardHeader>
                <item.icon aria-hidden="true" className="size-6 text-brass-strong" />
                <CardTitle className="mt-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Educational pillars */}
      <section aria-labelledby="pillars-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div id="pillars-heading">
              <SectionHeading
                eyebrow="Learn before you buy"
                title="Start with understanding, not an illustration"
                description="Three deep, plain-language guides to the strategies most families ask about."
              />
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass-strong transition-colors hover:text-ink"
            >
              Browse all resources <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <Link
                key={pillar.href}
                href={pillar.href}
                className="group rounded-xl border border-border bg-surface p-6 shadow-card transition-all hover:border-brass/50 hover:shadow-card-lg"
              >
                <h3 className="font-display text-xl font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-strong">
                  Explore the guide
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust stats */}
      <section aria-label="Track record" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-surface p-8 text-center">
              <p className="font-display text-4xl font-semibold text-navy dark:text-brass">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm text-ink-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink-faint">
          Demo figures — replace with verified numbers before launch.
        </p>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="tools-heading">
          <SectionHeading
            eyebrow="Interactive tools"
            title="Run your own numbers first"
            description="Free, no-signup calculators built for understanding — every result clearly labeled as hypothetical."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex gap-4 rounded-xl border border-border bg-surface p-6 shadow-card transition-all hover:border-brass/50 hover:shadow-card-lg"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-navy dark:text-on-navy">
                <tool.icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold text-ink">{tool.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{tool.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section aria-labelledby="partners-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="partners-heading">
            <SectionHeading
              eyebrow="Carrier access"
              title="One conversation, 100+ institutions"
              description="BTI-affiliated professionals can compare products across a wide carrier network — so the recommendation fits you, not a quota."
              align="center"
            />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredPartners.map((partner) => (
              <Card key={partner.slug}>
                <CardHeader>
                  <Badge variant="navy" className="w-fit">
                    {partner.category}
                  </Badge>
                  <CardTitle className="mt-2">{partner.name}</CardTitle>
                  <CardDescription>{partner.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/partners" className={buttonVariants({ variant: "outline" })}>
              See our partner network
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Featured resources */}
      {featuredArticles.length > 0 && (
        <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div id="featured-heading">
              <SectionHeading eyebrow="From the library" title="Featured reading" />
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass-strong transition-colors hover:text-ink"
            >
              All resources <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredArticles.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="group flex flex-col rounded-xl border border-border bg-surface p-6 shadow-card transition-all hover:border-brass/50 hover:shadow-card-lg"
              >
                <div className="flex items-center gap-2 text-xs text-ink-faint">
                  <Badge variant="brass">{article.categoryName}</Badge>
                  <span>{article.readMinutes} min read</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink group-hover:text-brass-strong">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {article.excerpt}
                </p>
                <p className="mt-4 text-xs text-ink-faint">{formatDate(article.publishedAt)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand
        title="Ready to understand your options?"
        description="Bring your questions. A licensed professional will walk through the concepts, your numbers, and the trade-offs — education first, always."
        secondaryLabel="Try the tools first"
        secondaryHref="/tools"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="educational" />
      </div>
    </div>
  );
}
