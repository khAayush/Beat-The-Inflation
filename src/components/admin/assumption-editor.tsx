"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateCalculatorAssumption } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function AssumptionEditor({
  calculatorKey,
  field,
  value,
  readOnly,
}: {
  calculatorKey: string;
  field: string;
  value: number;
  readOnly?: boolean;
}) {
  const [draft, setDraft] = useState(String(value));
  const [pending, startTransition] = useTransition();
  const { toast } = useToast();
  const dirty = Number(draft) !== value;
  const inputId = `assumption-${calculatorKey}-${field}`;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={inputId} className="sr-only">
        {field} for {calculatorKey}
      </label>
      <Input
        id={inputId}
        type="number"
        step="any"
        value={draft}
        readOnly={readOnly}
        onChange={(e) => setDraft(e.target.value)}
        className="h-9 w-32 text-right tabular-nums"
      />
      {!readOnly && dirty && (
        <Button
          size="sm"
          variant="secondary"
          disabled={pending || Number.isNaN(Number(draft))}
          onClick={() =>
            startTransition(async () => {
              const result = await updateCalculatorAssumption(calculatorKey, field, Number(draft));
              if (result.ok) toast(`Updated ${field}`);
              else toast(result.error ?? "Update failed", "error");
            })
          }
        >
          {pending ? <Loader2 aria-hidden="true" className="size-3.5 animate-spin" /> : "Save"}
        </Button>
      )}
    </div>
  );
}
