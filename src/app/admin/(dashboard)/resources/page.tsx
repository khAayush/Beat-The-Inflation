import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma, tryDb } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/status-badge";
import { ArticleActions } from "@/components/admin/article-actions";

export const dynamic = "force-dynamic";

export default async function AdminResourcesPage() {
  const session = await auth();
  const role = session?.user?.role;
  const canWrite = role === "ADMIN" || role === "EDITOR";

  const articles = await tryDb(
    () =>
      prisma.resourceArticle.findMany({
        orderBy: { updatedAt: "desc" },
        include: { category: true, author: { select: { name: true } } },
      }),
    [],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Resources</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Articles, guides, and videos. Publication requires compliance approval.
          </p>
        </div>
        {canWrite && (
          <Link href="/admin/resources/new" className={buttonVariants({ size: "sm" })}>
            <Plus aria-hidden="true" className="size-4" /> New resource
          </Link>
        )}
      </div>

      {articles.length === 0 ? (
        <EmptyState
          title="No resources yet"
          description="Create your first draft, then submit it for compliance review to publish."
          action={
            canWrite ? (
              <Link href="/admin/resources/new" className={buttonVariants({ size: "sm" })}>
                <Plus aria-hidden="true" className="size-4" /> New resource
              </Link>
            ) : undefined
          }
        />
      ) : (
        <Table>
          <THead>
            <TR className="hover:bg-surface-2">
              <TH>Title</TH>
              <TH>Category</TH>
              <TH>Type</TH>
              <TH>Author</TH>
              <TH>Updated</TH>
              <TH>Status</TH>
              <TH>Actions</TH>
            </TR>
          </THead>
          <TBody>
            {articles.map((article) => (
              <TR key={article.id}>
                <TD className="max-w-72">
                  {canWrite ? (
                    <Link
                      href={`/admin/resources/${article.id}/edit`}
                      className="font-medium text-ink transition-colors hover:text-brass-strong"
                    >
                      {article.title}
                    </Link>
                  ) : (
                    <span className="font-medium">{article.title}</span>
                  )}
                  <p className="mt-0.5 text-xs text-ink-faint">/{article.slug}</p>
                </TD>
                <TD>
                  <Badge variant="navy">{article.category.name}</Badge>
                </TD>
                <TD className="text-sm capitalize text-ink-muted">{article.type.toLowerCase()}</TD>
                <TD className="whitespace-nowrap text-sm text-ink-muted">
                  {article.author?.name ?? "—"}
                </TD>
                <TD className="whitespace-nowrap text-xs text-ink-faint">
                  {formatDate(article.updatedAt)}
                </TD>
                <TD>
                  <StatusBadge status={article.status} />
                </TD>
                <TD>
                  <ArticleActions
                    articleId={article.id}
                    status={article.status}
                    canSubmit={canWrite}
                    canArchive={role === "ADMIN"}
                  />
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      )}
    </div>
  );
}
