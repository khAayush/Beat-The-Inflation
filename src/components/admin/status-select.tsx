"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { humanizeEnum } from "@/lib/utils";
import type { ActionResult } from "@/lib/actions/public";

/** Inline status dropdown wired to a server action, with toast feedback. */
export function StatusSelect({
  id,
  current,
  options,
  action,
  label,
  disabled,
}: {
  id: string;
  current: string;
  options: string[];
  action: (id: string, status: string) => Promise<ActionResult>;
  label: string;
  disabled?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const { toast } = useToast();

  return (
    <span className="inline-flex items-center gap-2">
      <label htmlFor={`status-${id}`} className="sr-only">
        {label}
      </label>
      <select
        id={`status-${id}`}
        value={current}
        disabled={disabled || pending}
        onChange={(e) => {
          const status = e.target.value;
          startTransition(async () => {
            const result = await action(id, status);
            if (result.ok) {
              toast(`Status updated to ${humanizeEnum(status)}`);
            } else {
              toast(result.error ?? "Update failed", "error");
            }
          });
        }}
        className="h-9 rounded-md border border-border-strong bg-surface px-2.5 text-sm text-ink focus:border-brass focus:outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-50"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {humanizeEnum(opt)}
          </option>
        ))}
      </select>
      {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin text-ink-faint" />}
    </span>
  );
}
