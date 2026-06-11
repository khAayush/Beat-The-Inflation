import type { Metadata } from "next";
import { Landmark } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { CtaBand } from "@/components/sections/cta-band";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPartners } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Partner Institutions",
  description:
    "Beat The Inflation works with licensed professionals who can access products from 100+ financial institutions — so recommendations fit families, not quotas.",
};

export default async function PartnersPage() {
  const partners = await getPartners();

  return (
    <div className="space-y-20 pb-20 sm:space-y-24 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Partners" }]}
        eyebrow="Carrier network"
        title="100+ institutions. Zero allegiance to any one of them."
        description="Product diversity is a consumer protection: when a professional can compare across carriers, the recommendation has to compete. Here's a representative slice of the network."
      />

      <section aria-labelledby="partners-grid-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="partners-grid-heading" className="sr-only">
          <h2>Partner institutions</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <Card key={partner.slug} className="transition-shadow hover:shadow-card-lg">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-navy-soft text-navy dark:text-on-navy">
                    <Landmark aria-hidden="true" className="size-5" />
                  </span>
                  <Badge variant={partner.featured ? "brass" : "neutral"}>
                    {partner.category}
                  </Badge>
                </div>
                <CardTitle className="mt-3">{partner.name}</CardTitle>
                <CardDescription>{partner.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-ink-faint">
          Institution names shown are placeholders for demonstration. Carrier names and logos will
          be displayed only with written permission, per carrier agreements and state insurance
          advertising rules.
        </p>
      </section>

      <section aria-labelledby="why-heading" className="bg-surface-2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="why-heading">
            <SectionHeading
              eyebrow="Why it matters"
              title="What '100+ institutions' means for you"
              align="center"
            />
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            {[
              {
                title: "Real comparison",
                body: "Caps, fees, and riders vary widely between carriers. Access to many means the numbers compete for you.",
              },
              {
                title: "Right-fit products",
                body: "Niche needs — survivorship policies, MYGAs, living-benefit riders — get matched to carriers that do them well.",
              },
              {
                title: "Carrier strength",
                body: "Financial strength ratings become part of the selection, not an afterthought. Guarantees are only as good as the issuer.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-surface p-6 text-center shadow-card">
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let the carriers compete for your situation"
        description="A licensed professional can show you how the same need prices out across multiple institutions — that comparison alone is worth the conversation."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="educational" />
      </div>
    </div>
  );
}
