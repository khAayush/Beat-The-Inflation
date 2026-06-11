import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, Play, Search } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { DisclaimerNote, EducationalTag } from "@/components/sections/disclaimer-note";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCategories, getPublishedArticles } from "@/lib/content";
import { formatDate, cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resources: Articles, Guides & Videos",
  description:
    "Plain-language articles, downloadable guides, and video explainers on IUL, annuities, retirement income, and generational wealth transfer.",
};

const TYPE_ICON = {
  ARTICLE: FileText,
  GUIDE: Download,
  VIDEO: Play,
} as const;

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const [articles, categories] = await Promise.all([
    getPublishedArticles({ categorySlug: category, query: q }),
    getCategories(),
  ]);

  return (
    <div className="space-y-12 pb-20 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Resources" }]}
        eyebrow="The library"
        title="Learn at your own pace"
        description="Every piece is reviewed for accuracy and compliance before publication, and all of it is educational — no pitches disguised as articles."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search + filters */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
            <Link
              href="/resources"
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                !category
                  ? "border-brass bg-brass-soft text-brass-strong"
                  : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink",
              )}
              aria-current={!category ? "true" : undefined}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/resources?category=${cat.slug}`}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  category === cat.slug
                    ? "border-brass bg-brass-soft text-brass-strong"
                    : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink",
                )}
                aria-current={category === cat.slug ? "true" : undefined}
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          <form action="/resources" method="get" role="search" className="relative w-full lg:w-80">
            {category && <input type="hidden" name="category" value={category} />}
            <label htmlFor="resource-search" className="sr-only">
              Search resources
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-faint"
            />
            <Input
              id="resource-search"
              type="search"
              name="q"
              defaultValue={q ?? ""}
              placeholder="Search articles, guides, videos…"
              className="pl-10"
            />
          </form>
        </div>

        {/* Results */}
        {articles.length === 0 ? (
          <EmptyState
            className="mt-10"
            title="Nothing matched"
            description={
              q
                ? `No resources matched “${q}”. Try a broader term or clear the filters.`
                : "No resources in this category yet — new content is reviewed and published regularly."
            }
            action={
              <Link href="/resources" className={buttonVariants({ variant: "outline", size: "sm" })}>
                Clear filters
              </Link>
            }
          />
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              const Icon = TYPE_ICON[article.type];
              return (
                <li key={article.slug}>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 shadow-card transition-all hover:border-brass/50 hover:shadow-card-lg"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant="brass">{article.categoryName}</Badge>
                      <span className="flex items-center gap-1.5 text-xs text-ink-faint">
                        <Icon aria-hidden="true" className="size-3.5" />
                        {article.type === "VIDEO"
                          ? `${article.readMinutes} min watch`
                          : `${article.readMinutes} min read`}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-ink group-hover:text-brass-strong">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {article.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-ink-faint">
                      <span>{formatDate(article.publishedAt)}</span>
                      <span className="font-medium capitalize">{article.type.toLowerCase()}</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-12 space-y-4">
          <EducationalTag />
          <DisclaimerNote variant="educational" />
        </div>
      </div>
    </div>
  );
}
