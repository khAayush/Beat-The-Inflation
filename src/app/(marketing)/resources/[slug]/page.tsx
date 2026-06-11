import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Download } from "lucide-react";
import { getArticleBySlug, getPublishedArticles } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Markdown } from "@/lib/markdown";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ShareButtons } from "@/components/sections/share-buttons";
import { DisclaimerNote, EducationalTag } from "@/components/sections/disclaimer-note";
import { CtaBand } from "@/components/sections/cta-band";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Resource not found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `${siteConfig.url}/resources/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt.toISOString(),
      url: `${siteConfig.url}/resources/${article.slug}`,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = (await getPublishedArticles({ categorySlug: article.categorySlug }))
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const url = `${siteConfig.url}/resources/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt.toISOString(),
    url,
    publisher: { "@type": "Organization", name: siteConfig.name },
    keywords: article.tags.join(", "),
  };

  return (
    <div className="pb-20 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-navy-deep">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="[&_a:hover]:text-on-navy [&_a]:text-on-navy-muted [&_ol]:text-on-navy-muted/70 [&_span]:text-on-navy">
            <Breadcrumbs
              items={[{ label: "Resources", href: "/resources" }, { label: article.title }]}
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="brass">{article.categoryName}</Badge>
            <span className="flex items-center gap-1.5 text-sm text-on-navy-muted">
              <Clock aria-hidden="true" className="size-4" />
              {article.type === "VIDEO"
                ? `${article.readMinutes} min watch`
                : `${article.readMinutes} min read`}
            </span>
            <span className="text-sm text-on-navy-muted">{formatDate(article.publishedAt)}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-on-navy sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-on-navy-muted">{article.excerpt}</p>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-5">
          <EducationalTag />
          <ShareButtons title={article.title} url={url} />
        </div>

        {article.videoUrl?.startsWith("https://") && (
          <div className="mt-8 overflow-hidden rounded-xl border border-border">
            <iframe
              src={article.videoUrl}
              title={article.title}
              className="aspect-video w-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        )}

        {article.downloadUrl && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-brass/30 bg-brass-soft p-5">
            <div className="flex items-center gap-3">
              <Download aria-hidden="true" className="size-5 text-brass-strong" />
              <div>
                <p className="font-semibold text-ink">Downloadable guide</p>
                <p className="text-sm text-ink-muted">Free PDF — no email required.</p>
              </div>
            </div>
            <a
              href={article.downloadUrl}
              className={buttonVariants({ variant: "primary", size: "sm" })}
              download
            >
              Download PDF
            </a>
          </div>
        )}

        <div className="mt-8">
          <Markdown content={article.content} />
        </div>

        {article.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <div className="mt-10">
          <DisclaimerNote variant="educational" />
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass-strong transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All resources
          </Link>
          <ShareButtons title={article.title} url={url} />
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-heading" className="font-display text-2xl font-semibold text-ink">
            Keep reading in {article.categoryName}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/resources/${rel.slug}`}
                className="group flex flex-col rounded-xl border border-border bg-surface p-6 shadow-card transition-all hover:border-brass/50 hover:shadow-card-lg"
              >
                <Badge variant="brass" className="w-fit">
                  {rel.categoryName}
                </Badge>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink group-hover:text-brass-strong">
                  {rel.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{rel.excerpt}</p>
                <p className="mt-4 text-xs text-ink-faint">{rel.readMinutes} min</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-16">
        <CtaBand
          title="Prefer answers in conversation form?"
          description="Bring what you've read to a free session with a licensed professional — questions encouraged, skepticism welcome."
        />
      </div>
    </div>
  );
}
