import { auth } from "@/lib/auth";
import { prisma, tryDb } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { Markdown } from "@/lib/markdown";
import { StatusBadge } from "@/components/admin/status-badge";
import { ReviewActions } from "@/components/admin/review-actions";

export const dynamic = "force-dynamic";

export default async function CompliancePage() {
  const session = await auth();
  const role = session?.user?.role;
  const canDecide = role === "ADMIN" || role === "COMPLIANCE_REVIEWER";

  const [pending, recentDecisions] = await Promise.all([
    tryDb(
      () =>
        prisma.resourceArticle.findMany({
          where: { status: "PENDING_REVIEW" },
          orderBy: { updatedAt: "asc" },
          include: { category: true, author: { select: { name: true } } },
        }),
      [],
    ),
    tryDb(
      () =>
        prisma.complianceReview.findMany({
          where: { decision: { not: "PENDING" } },
          orderBy: { updatedAt: "desc" },
          take: 8,
          include: {
            article: { select: { title: true } },
            reviewer: { select: { name: true } },
          },
        }),
      [],
    ),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Compliance review queue</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Nothing reaches the public site without an approval recorded here. {pending.length}{" "}
          awaiting decision.
        </p>
      </div>

      {!canDecide && (
        <Alert variant="info" title="View-only access">
          Your role can review content and context here, but approval and rejection are limited to
          Admin and Compliance Reviewer roles.
        </Alert>
      )}

      {pending.length === 0 ? (
        <EmptyState
          title="Queue is clear"
          description="When an editor submits a draft for review, it appears here with the full content inline."
        />
      ) : (
        <div className="space-y-6">
          {pending.map((article) => (
            <Card key={article.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={article.status} />
                  <Badge variant="navy">{article.category.name}</Badge>
                  <span className="text-xs text-ink-faint">
                    by {article.author?.name ?? "Unknown"} · submitted{" "}
                    {formatDateTime(article.updatedAt)}
                  </span>
                </div>
                <CardTitle className="mt-1 font-display text-xl">{article.title}</CardTitle>
                <CardDescription>{article.excerpt}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <details className="rounded-lg border border-border bg-surface-2 p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-ink">
                    Read full content
                  </summary>
                  <div className="mt-4 max-h-96 overflow-y-auto rounded-md bg-surface p-4">
                    <Markdown content={article.content} />
                  </div>
                </details>
                {canDecide && <ReviewActions articleId={article.id} />}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <section aria-labelledby="decisions-heading" className="space-y-4">
        <h3 id="decisions-heading" className="font-display text-lg font-semibold text-ink">
          Recent decisions
        </h3>
        {recentDecisions.length === 0 ? (
          <p className="text-sm text-ink-faint">No decisions recorded yet.</p>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
            {recentDecisions.map((review) => (
              <li key={review.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{review.article.title}</p>
                  <p className="text-xs text-ink-faint">
                    {review.reviewer?.name ?? "—"} · {formatDateTime(review.updatedAt)}
                    {review.comment && ` · “${review.comment}”`}
                  </p>
                </div>
                <StatusBadge status={review.decision} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
