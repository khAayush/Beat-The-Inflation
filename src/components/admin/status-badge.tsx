import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { humanizeEnum } from "@/lib/utils";

const STATUS_VARIANTS: Record<string, BadgeVariant> = {
  // Content workflow
  DRAFT: "neutral",
  PENDING_REVIEW: "warning",
  APPROVED: "success",
  REJECTED: "danger",
  ARCHIVED: "outline",
  // Leads
  NEW: "info",
  CONTACTED: "brass",
  QUALIFIED: "navy",
  CONVERTED: "success",
  CLOSED: "outline",
  // Appointments
  REQUESTED: "info",
  CONFIRMED: "brass",
  COMPLETED: "success",
  CANCELLED: "outline",
  // Inquiries / reviews
  OPEN: "info",
  IN_PROGRESS: "warning",
  RESOLVED: "success",
  PENDING: "warning",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge variant={STATUS_VARIANTS[status] ?? "neutral"}>{humanizeEnum(status)}</Badge>;
}
