import { type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type AlertVariant = "info" | "success" | "warning" | "danger";

const styles: Record<AlertVariant, { box: string; icon: ReactNode }> = {
  info: {
    box: "border-info/30 bg-info-soft text-info",
    icon: <Info aria-hidden="true" className="size-4.5 shrink-0" />,
  },
  success: {
    box: "border-success/30 bg-success-soft text-success",
    icon: <CheckCircle2 aria-hidden="true" className="size-4.5 shrink-0" />,
  },
  warning: {
    box: "border-warning/30 bg-warning-soft text-warning",
    icon: <AlertTriangle aria-hidden="true" className="size-4.5 shrink-0" />,
  },
  danger: {
    box: "border-danger/30 bg-danger-soft text-danger",
    icon: <ShieldAlert aria-hidden="true" className="size-4.5 shrink-0" />,
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const s = styles[variant];
  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-lg border p-4 text-sm", s.box, className)}
    >
      {s.icon}
      <div className="space-y-0.5">
        {title && <p className="font-semibold">{title}</p>}
        <div className="leading-relaxed opacity-90">{children}</div>
      </div>
    </div>
  );
}
