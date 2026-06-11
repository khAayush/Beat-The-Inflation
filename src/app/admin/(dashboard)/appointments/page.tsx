import { prisma, tryDb } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { updateAppointmentStatus } from "@/lib/actions/admin";
import { formatDate, formatDateTime } from "@/lib/utils";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { StatusSelect } from "@/components/admin/status-select";

export const dynamic = "force-dynamic";

const APPOINTMENT_STATUSES = ["REQUESTED", "CONFIRMED", "COMPLETED", "CANCELLED"];

export default async function AppointmentsPage() {
  const session = await auth();
  const canEdit = session?.user?.role === "ADMIN" || session?.user?.role === "EDITOR";

  const appointments = await tryDb(
    () => prisma.appointmentRequest.findMany({ orderBy: { createdAt: "desc" } }),
    [],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Appointment requests</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Consultation requests from the scheduler flow. {appointments.length} total.
          </p>
        </div>
        {!canEdit && <Badge variant="info">Read-only for your role</Badge>}
      </div>

      {appointments.length === 0 ? (
        <EmptyState
          title="No appointment requests yet"
          description="Requests from the contact page scheduler will appear here for confirmation."
        />
      ) : (
        <Table>
          <THead>
            <TR className="hover:bg-surface-2">
              <TH>Contact</TH>
              <TH>State</TH>
              <TH>Topic</TH>
              <TH>Preferred time</TH>
              <TH>Requested</TH>
              <TH>Status</TH>
            </TR>
          </THead>
          <TBody>
            {appointments.map((appt) => (
              <TR key={appt.id}>
                <TD>
                  <p className="font-medium">{appt.name}</p>
                  <p className="text-xs text-ink-faint">{appt.email}</p>
                  {appt.phone && <p className="text-xs text-ink-faint">{appt.phone}</p>}
                </TD>
                <TD className="whitespace-nowrap">{appt.state}</TD>
                <TD className="max-w-52 text-sm text-ink-muted">{appt.topic}</TD>
                <TD className="whitespace-nowrap text-sm text-ink-muted">
                  {appt.preferredDate ? formatDate(appt.preferredDate) : "Flexible"}
                  {appt.preferredTime && (
                    <span className="block text-xs text-ink-faint">{appt.preferredTime}</span>
                  )}
                </TD>
                <TD className="whitespace-nowrap text-xs text-ink-faint">
                  {formatDateTime(appt.createdAt)}
                </TD>
                <TD>
                  <StatusSelect
                    id={appt.id}
                    current={appt.status}
                    options={APPOINTMENT_STATUSES}
                    action={updateAppointmentStatus}
                    label={`Status for ${appt.name}`}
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
