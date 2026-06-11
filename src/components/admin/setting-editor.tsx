"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateSiteSetting } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";

export function SettingEditor({
  settingKey,
  label,
  description,
  value,
  readOnly,
}: {
  settingKey: string;
  label: string;
  description?: string;
  value: string;
  readOnly?: boolean;
}) {
  const [draft, setDraft] = useState(value);
  const [pending, startTransition] = useTransition();
  const { toast } = useToast();
  const inputId = `setting-${settingKey}`;

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <label htmlFor={inputId} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {description && <p className="mt-0.5 text-xs text-ink-faint">{description}</p>}
      <Textarea
        id={inputId}
        value={draft}
        readOnly={readOnly}
        onChange={(e) => setDraft(e.target.value)}
        className="mt-3 min-h-20 text-sm"
      />
      {!readOnly && (
        <div className="mt-3 flex justify-end">
          <Button
            size="sm"
            variant="secondary"
            disabled={pending || draft === value}
            onClick={() =>
              startTransition(async () => {
                const result = await updateSiteSetting({ key: settingKey, value: draft });
                if (result.ok) toast(`Saved “${label}”`);
                else toast(result.error ?? "Save failed", "error");
              })
            }
          >
            {pending ? <Loader2 aria-hidden="true" className="size-3.5 animate-spin" /> : "Save"}
          </Button>
        </div>
      )}
    </div>
  );
}
