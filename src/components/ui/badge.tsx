import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "neutral"
  | "brass"
  | "navy"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "outline";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-surface-2 text-ink-muted border border-border",
  brass: "bg-brass-soft text-brass-strong border border-brass/30",
  navy: "bg-navy-soft text-navy border border-navy/15 dark:text-on-navy dark:border-border",
  success: "bg-success-soft text-success border border-success/25",
  warning: "bg-warning-soft text-warning border border-warning/25",
  danger: "bg-danger-soft text-danger border border-danger/25",
  info: "bg-info-soft text-info border border-info/25",
  outline: "border border-border-strong text-ink-muted",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
