import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { CtaBand } from "@/components/sections/cta-band";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Beat The Inflation",
  description:
    "Beat The Inflation (BTI) is a financial education platform helping families understand IUL, annuities, and generational wealth transfer — education first, products second.",
};

const VALUES = [
  {
    icon: BookOpenCheck,
    title: "Education before products",
    description:
      "You'll understand the concept, the costs, and the alternatives before anyone shows you an illustration. If you leave with knowledge and no policy, that's a success.",
  },
  {
    icon: Scale,
    title: "Honest trade-offs",
    description:
      "Every guarantee costs something. We name the cost out loud — caps, fees, surrender periods — because trust survives only when the fine print is read aloud.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance as culture",
    description:
      "Every piece of content on this platform passes a compliance review before publication. No guaranteed-return language, no pressure tactics, no exceptions.",
  },
  {
    icon: HeartHandshake,
    title: "Families, not transactions",
    description:
      "Generational planning is a relationship measured in decades. We'd rather be your family's second opinion for ten years than a one-time signature.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-20 pb-20 sm:space-y-24 sm:pb-28">
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="Who we are"
        title="Beat The Inflation"
        description="BTI exists because most families learn about IUL, annuities, and estate planning from someone trying to sell them — at the moment of the pitch. We think the learning should come first."
      />

      <section aria-labelledby="story-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div id="story-heading">
              <SectionHeading eyebrow="Our story" title="Why 'Beat The Inflation'?" />
            </div>
            <div className="mt-5 space-y-4 leading-relaxed text-ink-muted">
              <p>
                Inflation is the quietest force in personal finance. It never appears as a loss on
                a statement, yet it cuts the purchasing power of idle money roughly in half every
                generation. Families who beat it have one thing in common:{" "}
                <strong className="text-ink">they understood their options early</strong>.
              </p>
              <p>
                Beat The Inflation was founded as an education-first platform by licensed
                insurance professionals who were tired of watching people sign contracts they
                couldn&apos;t explain. We teach the mechanics — index crediting, surrender
                schedules, beneficiary design — in plain language, then connect families with
                licensed professionals who can apply them.
              </p>
              <p>
                Our professionals can access products from a network of more than 100 financial
                institutions, which means the conversation starts with your situation rather than
                a single carrier&apos;s catalog.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-strong">
                At a glance
              </p>
              <dl className="mt-4 space-y-4">
                {[
                  { term: "Founded", detail: "Education-first financial platform" },
                  { term: "Focus", detail: "IUL · Annuities · Wealth transfer" },
                  { term: "Network", detail: "100+ partner institutions" },
                  { term: "Headquarters", detail: siteConfig.contact.address },
                ].map((row) => (
                  <div key={row.term} className="flex justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
                    <dt className="text-sm font-medium text-ink">{row.term}</dt>
                    <dd className="text-right text-sm text-ink-muted">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl bg-navy-deep p-6">
              <p className="font-display text-xl font-semibold leading-snug text-on-navy">
                “{siteConfig.tagline}”
              </p>
              <p className="mt-2 text-sm text-on-navy-muted">The BTI operating principle</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="values-heading">
            <SectionHeading
              eyebrow="How we work"
              title="Four commitments we don't bend"
              align="center"
            />
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {VALUES.map((value) => (
              <Card key={value.title}>
                <CardHeader>
                  <value.icon aria-hidden="true" className="size-6 text-brass-strong" />
                  <CardTitle className="mt-2">{value.title}</CardTitle>
                  <CardDescription>{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="team-heading">
          <SectionHeading
            eyebrow="The team"
            title="Licensed professionals, teaching first"
            description="Agent bios, headshots, and state license details will appear here once finalized — a deliberate placeholder rather than stock-photo filler."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { role: "Founder & Licensed Agent", focus: "IUL design and policy review" },
            { role: "Licensed Agent", focus: "Annuities and retirement income" },
            { role: "Compliance Reviewer", focus: "Content accuracy and disclosures" },
          ].map((member, i) => (
            <div key={i} className="rounded-xl border border-dashed border-border-strong bg-surface p-6 text-center">
              <div
                aria-hidden="true"
                className="mx-auto flex size-16 items-center justify-center rounded-full bg-navy-soft font-display text-xl font-semibold text-navy dark:text-on-navy"
              >
                BTI
              </div>
              <p className="mt-4 font-semibold text-ink">{member.role}</p>
              <p className="mt-1 text-sm text-ink-muted">{member.focus}</p>
              <p className="mt-3 text-xs text-ink-faint">Bio & license no. pending</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/partners" className={buttonVariants({ variant: "outline" })}>
            Meet our partner institutions
          </Link>
        </div>
      </section>

      <CtaBand
        title="Have a question we haven't answered?"
        description="That's exactly what the free conversation is for. Bring the skeptical questions — they're our favorite kind."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="educational" />
      </div>
    </div>
  );
}
