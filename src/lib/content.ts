import { cache } from "react";
import { prisma, tryDb } from "@/lib/prisma";
import { siteConfig } from "@/lib/site";
import {
  FALLBACK_ARTICLES,
  FALLBACK_CATEGORIES,
  FALLBACK_DISCLOSURES,
  FALLBACK_PARTNERS,
  FALLBACK_TESTIMONIALS,
} from "@/lib/fallback-content";

/** Normalized public article shape used by all marketing pages. */
export interface PublicArticle {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  categoryName: string;
  categorySlug: string;
  type: "ARTICLE" | "GUIDE" | "VIDEO";
  tags: string[];
  readMinutes: number;
  videoUrl: string | null;
  downloadUrl: string | null;
  featured: boolean;
  publishedAt: Date;
}

function fallbackToPublic(): PublicArticle[] {
  const categoryName = new Map(FALLBACK_CATEGORIES.map((c) => [c.slug, c.name]));
  return FALLBACK_ARTICLES.map((a) => ({
    title: a.title,
    slug: a.slug,
    excerpt: a.excerpt,
    content: a.content,
    categoryName: categoryName.get(a.categorySlug) ?? a.categorySlug,
    categorySlug: a.categorySlug,
    type: a.type,
    tags: a.tags,
    readMinutes: a.readMinutes,
    videoUrl: a.videoUrl ?? null,
    downloadUrl: a.downloadUrl ?? null,
    featured: a.featured,
    publishedAt: new Date(a.publishedAt),
  })).sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

interface PublishedArticleRow {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: { name: string; slug: string };
  type: string;
  tags: string[];
  readMinutes: number;
  videoUrl: string | null;
  downloadUrl: string | null;
  featured: boolean;
  publishedAt: Date | null;
}

function rowToPublic(r: PublishedArticleRow): PublicArticle {
  return {
    title: r.title,
    slug: r.slug,
    excerpt: r.excerpt,
    content: r.content,
    categoryName: r.category.name,
    categorySlug: r.category.slug,
    type: r.type as PublicArticle["type"],
    tags: r.tags,
    readMinutes: r.readMinutes,
    videoUrl: r.videoUrl,
    downloadUrl: r.downloadUrl,
    featured: r.featured,
    publishedAt: r.publishedAt as Date,
  };
}

export async function getPublishedArticles(options?: {
  categorySlug?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<PublicArticle[]> {
  const articles = await tryDb(async () => {
    const rows = await prisma.resourceArticle.findMany({
      where: { status: "APPROVED", publishedAt: { not: null } },
      include: { category: true },
      orderBy: { publishedAt: "desc" },
    });
    return rows.map(rowToPublic);
  }, fallbackToPublic());

  let result = articles;
  if (options?.categorySlug) {
    result = result.filter((a) => a.categorySlug === options.categorySlug);
  }
  if (options?.query) {
    const q = options.query.toLowerCase();
    result = result.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }
  if (options?.featuredOnly) {
    result = result.filter((a) => a.featured);
  }
  return result;
}

/**
 * Single-article lookup by slug. Wrapped in React cache() so generateMetadata
 * and the page share one query per request.
 */
export const getArticleBySlug = cache(async (slug: string): Promise<PublicArticle | null> => {
  return tryDb(
    async () => {
      const row = await prisma.resourceArticle.findFirst({
        where: { slug, status: "APPROVED", publishedAt: { not: null } },
        include: { category: true },
      });
      return row ? rowToPublic(row) : null;
    },
    fallbackToPublic().find((a) => a.slug === slug) ?? null,
  );
});

export async function getCategories() {
  return tryDb(
    async () =>
      (await prisma.resourceCategory.findMany({ orderBy: { name: "asc" } })).map((c) => ({
        name: c.name,
        slug: c.slug,
        description: c.description ?? "",
      })),
    FALLBACK_CATEGORIES,
  );
}

export async function getPartners() {
  return tryDb(
    async () =>
      (
        await prisma.partner.findMany({ orderBy: { sortOrder: "asc" } })
      ).map((p) => ({
        name: p.name,
        slug: p.slug,
        description: p.description,
        category: p.category ?? "Partner",
        featured: p.featured,
        sortOrder: p.sortOrder,
      })),
    FALLBACK_PARTNERS,
  );
}

export async function getTestimonials() {
  return tryDb(
    async () =>
      (
        await prisma.testimonial.findMany({
          where: { approved: true },
          orderBy: { sortOrder: "asc" },
        })
      ).map((t) => ({
        quote: t.quote,
        authorName: t.authorName,
        authorContext: t.authorContext ?? "",
        approved: t.approved,
        sortOrder: t.sortOrder,
      })),
    FALLBACK_TESTIMONIALS,
  );
}

/** Hard defaults for DB-managed site settings (also the no-database fallback). */
const SETTING_DEFAULTS: Record<string, string> = {
  "site.tagline": siteConfig.tagline,
  "contact.email": siteConfig.contact.email,
  "contact.phone": siteConfig.contact.phone,
  "compliance.license_line": siteConfig.licenseLine,
  "compliance.testimonial_note":
    "Testimonials reflect individual experiences with educational consultations and do not predict outcomes or product performance.",
};

/**
 * DB-managed site settings merged over the hard defaults in site.ts.
 * Wrapped in React cache() so the footer, header, and pages share one
 * query per request.
 */
export const getSiteSettings = cache(async (): Promise<Record<string, string>> => {
  const rows = await tryDb(() => prisma.siteSetting.findMany(), []);
  const settings = { ...SETTING_DEFAULTS };
  for (const row of rows) {
    if (row.value.trim()) settings[row.key] = row.value;
  }
  return settings;
});

export async function getDisclosures(placement?: string) {
  const all = await tryDb(
    async () =>
      (
        await prisma.disclosure.findMany({ where: { active: true } })
      ).map((d) => ({
        key: d.key,
        title: d.title,
        body: d.body,
        placement: d.placement as (typeof FALLBACK_DISCLOSURES)[number]["placement"],
      })),
    FALLBACK_DISCLOSURES,
  );
  return placement ? all.filter((d) => d.placement === placement) : all;
}
