import { prisma, tryDb } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { updateLeadStatus } from "@/lib/actions/admin";
import { formatDateTime, humanizeEnum } from "@/lib/utils";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { StatusSelect } from "@/components/admin/status-select";

export const dynamic = "force-dynamic";

const LEAD_STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "CLOSED"];

export default async function LeadsPage() {
  const session = await auth();
  const canEdit = session?.user?.role === "ADMIN" || session?.user?.role === "EDITOR";

  const leads = await tryDb(
    () => prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
    [],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Leads</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Submissions from the public lead form. {leads.length} total.
          </p>
        </div>
        {!canEdit && <Badge variant="info">Read-only for your role</Badge>}
      </div>

      {leads.length === 0 ? (
        <EmptyState
          title="No leads yet"
          description="When visitors submit the contact form, leads land here with state and interest tags."
        />
      ) : (
        <Table>
          <THead>
            <TR className="hover:bg-surface-2">
              <TH>Contact</TH>
              <TH>State</TH>
              <TH>Interests</TH>
              <TH>Message</TH>
              <TH>Received</TH>
              <TH>Status</TH>
            </TR>
          </THead>
          <TBody>
            {leads.map((lead) => (
              <TR key={lead.id}>
                <TD>
                  <p className="font-medium">{lead.fullName}</p>
                  <p className="text-xs text-ink-faint">{lead.email}</p>
                  {lead.phone && <p className="text-xs text-ink-faint">{lead.phone}</p>}
                </TD>
                <TD className="whitespace-nowrap">{lead.state}</TD>
                <TD>
                  <div className="flex max-w-44 flex-wrap gap-1">
                    {lead.interests.map((interest) => (
                      <Badge key={interest} variant="brass">
                        {humanizeEnum(interest)}
                      </Badge>
                    ))}
                  </div>
                </TD>
                <TD className="max-w-60">
                  <p className="line-clamp-2 text-xs text-ink-muted">{lead.message ?? "—"}</p>
                  {lead.bestTime && (
                    <p className="mt-1 text-xs text-ink-faint">Best time: {lead.bestTime}</p>
                  )}
                </TD>
                <TD className="whitespace-nowrap text-xs text-ink-faint">
                  {formatDateTime(lead.createdAt)}
                </TD>
                <TD>
                  <StatusSelect
                    id={lead.id}
                    current={lead.status}
                    options={LEAD_STATUSES}
                    action={updateLeadStatus}
                    label={`Status for ${lead.fullName}`}
                    disabled={!canEdit}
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
