import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma, tryDb } from "@/lib/prisma";
import { ArticleForm } from "@/components/admin/article-form";
import { StatusBadge } from "@/components/admin/status-badge";

export const dynamic = "force-dynamic";

export default async function EditResourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== "ADMIN" && role !== "EDITOR") {
    redirect("/admin/resources");
  }

  const { id } = await params;
  const [article, categories] = await Promise.all([
    tryDb(() => prisma.resourceArticle.findUnique({ where: { id } }), null),
    tryDb(() => prisma.resourceCategory.findMany({ orderBy: { name: "asc" } }), []),
  ]);
  if (!article) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Edit resource</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Editing an approved article does not unpublish it; submit changes for review when
            content materially changes.
          </p>
        </div>
        <StatusBadge status={article.status} />
      </div>
      <ArticleForm
        articleId={article.id}
        categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        defaultValues={{
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          content: article.content,
          categoryId: article.categoryId,
          type: article.type,
          tags: article.tags.join(", "),
          videoUrl: article.videoUrl ?? "",
          downloadUrl: article.downloadUrl ?? "",
          featured: article.featured,
        }}
      />
    </div>
  );
}
