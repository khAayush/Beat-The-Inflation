"use client";

import { useMemo, useState } from "react";
import { estimateInsuranceNeeds } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";
import { RangeField } from "@/components/calculators/range-field";

function BreakdownBar({
  label,
  value,
  max,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  tone: "navy" | "brass" | "muted";
}) {
  const width = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
  const color =
    tone === "navy" ? "bg-navy dark:bg-info" : tone === "brass" ? "bg-brass" : "bg-ink-faint";
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-4 text-sm">
        <span className="text-ink-muted">{label}</span>
        <span className="font-semibold tabular-nums text-ink">{formatCurrency(value)}</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-3">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export function LifeNeedsCalculator() {
  const [annualIncome, setAnnualIncome] = useState(85_000);
  const [incomeYears, setIncomeYears] = useState(10);
  const [debts, setDebts] = useState(20_000);
  const [mortgageBalance, setMortgageBalance] = useState(220_000);
  const [educationCosts, setEducationCosts] = useState(80_000);
  const [existingCoverage, setExistingCoverage] = useState(100_000);
  const [liquidSavings, setLiquidSavings] = useState(40_000);

  const result = useMemo(
    () =>
      estimateInsuranceNeeds({
        annualIncome,
        incomeYears,
        debts,
        mortgageBalance,
        educationCosts,
        existingCoverage,
        liquidSavings,
      }),
    [annualIncome, incomeYears, debts, mortgageBalance, educationCosts, existingCoverage, liquidSavings],
  );

  const max = Math.max(result.totalObligations, 1);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <RangeField
          label="Annual income to replace"
          value={annualIncome}
          onChange={setAnnualIncome}
          min={0}
          max={400_000}
          step={5_000}
          format={(v) => formatCurrency(v)}
        />
        <RangeField
          label="Years of income"
          value={incomeYears}
          onChange={setIncomeYears}
          min={1}
          max={25}
        />
        <RangeField
          label="Debts (non-mortgage)"
          value={debts}
          onChange={setDebts}
          min={0}
          max={250_000}
          step={5_000}
          format={(v) => formatCurrency(v)}
        />
        <RangeField
          label="Mortgage balance"
          value={mortgageBalance}
          onChange={setMortgageBalance}
          min={0}
          max={1_000_000}
          step={10_000}
          format={(v) => formatCurrency(v)}
        />
        <RangeField
          label="Future education costs"
          value={educationCosts}
          onChange={setEducationCosts}
          min={0}
          max={500_000}
          step={5_000}
          format={(v) => formatCurrency(v)}
        />
        <RangeField
          label="Existing coverage + savings"
          value={existingCoverage + liquidSavings}
          onChange={(v) => {
            // Keep the simple single control; split proportionally for the model.
            setExistingCoverage(Math.round(v * 0.7));
            setLiquidSavings(Math.round(v * 0.3));
          }}
          min={0}
          max={2_000_000}
          step={10_000}
          format={(v) => formatCurrency(v)}
        />
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-xl border border-brass/30 bg-brass-soft p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-brass-strong">
            Estimated coverage to discuss
          </p>
          <p className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {formatCurrency(result.recommendedCoverage)}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            DIME-method estimate (Debt, Income, Mortgage, Education), rounded to $25k
          </p>
        </div>
        <div className="space-y-4">
          <BreakdownBar
            label={`Income replacement (${incomeYears} years)`}
            value={result.incomeReplacement}
            max={max}
            tone="navy"
          />
          <BreakdownBar label="Debts + mortgage" value={debts + mortgageBalance} max={max} tone="navy" />
          <BreakdownBar label="Education" value={educationCosts} max={max} tone="navy" />
          <BreakdownBar
            label="Minus: existing coverage & savings"
            value={result.offsets}
            max={max}
            tone="muted"
          />
          <BreakdownBar
            label="Resulting need"
            value={result.recommendedCoverage}
            max={max}
            tone="brass"
          />
        </div>
      </div>
    </div>
  );
}
