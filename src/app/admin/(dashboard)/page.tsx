import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma, tryDb, isDbAvailable } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Stat } from "@/components/ui/stat";
import { Alert } from "@/components/ui/alert";
import { EmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/admin/status-badge";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const dbUp = await isDbAvailable();

  const [leadCount, newLeadCount, pendingReviews, publishedCount, appointmentCount, recentLeads, recentAudit] =
    await Promise.all([
      tryDb(() => prisma.lead.count(), 0),
      tryDb(() => prisma.lead.count({ where: { status: "NEW" } }), 0),
      tryDb(() => prisma.resourceArticle.count({ where: { status: "PENDING_REVIEW" } }), 0),
      tryDb(() => prisma.resourceArticle.count({ where: { status: "APPROVED" } }), 0),
      tryDb(() => prisma.appointmentRequest.count({ where: { status: "REQUESTED" } }), 0),
      tryDb(
        () => prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
        [],
      ),
      tryDb(
        () =>
          prisma.auditLog.findMany({
            orderBy: { createdAt: "desc" },
            take: 6,
            include: { user: { select: { name: true } } },
          }),
        [],
      ),
    ]);

  return (
    <div className="space-y-8">
      {!dbUp && (
        <Alert variant="warning" title="Database not reachable">
          Start PostgreSQL (e.g. <code>docker compose up -d db</code>), run{" "}
          <code>npx prisma migrate dev</code> and <code>npx prisma db seed</code>, then reload.
          Counts below will show zero until then.
        </Alert>
      )}

      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Overview</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Lead flow, compliance queue, and content state at a glance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total leads" value={String(leadCount)} detail={`${newLeadCount} uncontacted`} />
        <Stat label="Pending compliance reviews" value={String(pendingReviews)} detail="Awaiting decision" />
        <Stat label="Published resources" value={String(publishedCount)} detail="Live on the site" />
        <Stat label="Appointment requests" value={String(appointmentCount)} detail="Awaiting confirmation" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Latest leads</CardTitle>
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brass-strong transition-colors hover:text-ink"
            >
              All leads <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </CardHeader>
          <CardContent>
            {recentLeads.length === 0 ? (
              <EmptyState
                title="No leads yet"
                description="Leads from the public contact form will appear here."
              />
            ) : (
              <ul className="divide-y divide-border">
                {recentLeads.map((lead) => (
                  <li key={lead.id} className="flex items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink">{lead.fullName}</p>
                      <p className="truncate text-xs text-ink-faint">
                        {lead.email} · {lead.state} · {formatDateTime(lead.createdAt)}
                      </p>
                    </div>
                    <StatusBadge status={lead.status} />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent activity</CardTitle>
            <Link
              href="/admin/compliance"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brass-strong transition-colors hover:text-ink"
            >
              Review queue <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </CardHeader>
          <CardContent>
            {recentAudit.length === 0 ? (
              <EmptyState
                title="No activity yet"
                description="Content edits, reviews, and status changes are audit-logged here."
              />
            ) : (
              <ul className="divide-y divide-border">
                {recentAudit.map((entry) => (
                  <li key={entry.id} className="py-3">
                    <p className="text-sm text-ink">
                      <span className="font-medium">{entry.user?.name ?? "System"}</span>{" "}
                      <span className="text-ink-muted">{entry.action.replace(/[._]/g, " ")}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-ink-faint">
                      {entry.entityType} · {formatDateTime(entry.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
