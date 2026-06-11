import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getPublishedArticles } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    { path: "", priority: 1.0 },
    { path: "/about", priority: 0.8 },
    { path: "/iul", priority: 0.9 },
    { path: "/annuities", priority: 0.9 },
    { path: "/wealth-transfer", priority: 0.9 },
    { path: "/partners", priority: 0.6 },
    { path: "/tools", priority: 0.9 },
    { path: "/resources", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.3 },
    { path: "/legal", priority: 0.3 },
  ].map((page) => ({
    url: `${siteConfig.url}${page.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: page.priority,
  }));

  const articles = await getPublishedArticles();
  const articlePages = articles.map((article) => ({
    url: `${siteConfig.url}/resources/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages];
}
