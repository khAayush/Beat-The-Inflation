"use client";

import { useMemo, useState } from "react";
import { estimateRetirementIncome, type RetirementAssumptions } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";
import { RangeField } from "@/components/calculators/range-field";
import { Stat } from "@/components/ui/stat";
import { Alert } from "@/components/ui/alert";

export function RetirementIncomeCalculator({
  assumptions,
}: {
  assumptions: RetirementAssumptions;
}) {
  const [currentSavings, setCurrentSavings] = useState(150_000);
  const [monthlyContribution, setMonthlyContribution] = useState(750);
  const [currentAge, setCurrentAge] = useState(45);
  const [retirementAge, setRetirementAge] = useState(67);
  const [desiredMonthlyIncome, setDesiredMonthlyIncome] = useState(4_000);

  const result = useMemo(
    () =>
      estimateRetirementIncome(
        { currentSavings, monthlyContribution, currentAge, retirementAge, desiredMonthlyIncome },
        assumptions,
      ),
    [currentSavings, monthlyContribution, currentAge, retirementAge, desiredMonthlyIncome, assumptions],
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <RangeField
          label="Current retirement savings"
          value={currentSavings}
          onChange={setCurrentSavings}
          min={0}
          max={2_000_000}
          step={10_000}
          format={(v) => formatCurrency(v)}
        />
        <RangeField
          label="Monthly contribution"
          value={monthlyContribution}
          onChange={setMonthlyContribution}
          min={0}
          max={5_000}
          step={50}
          format={(v) => formatCurrency(v)}
        />
        <RangeField label="Current age" value={currentAge} onChange={setCurrentAge} min={25} max={70} />
        <RangeField
          label="Target retirement age"
          value={retirementAge}
          onChange={setRetirementAge}
          min={Math.max(50, currentAge + 1)}
          max={75}
        />
        <RangeField
          label="Desired monthly income"
          value={desiredMonthlyIncome}
          onChange={setDesiredMonthlyIncome}
          min={1_000}
          max={20_000}
          step={250}
          format={(v) => formatCurrency(v)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label={`Projected balance at ${retirementAge}`}
          value={formatCurrency(result.projectedBalance)}
          detail={`Assumes ${(assumptions.accumulationRate * 100).toFixed(1)}%/yr while saving`}
        />
        <Stat
          label={`Sustainable income (${assumptions.incomeYears} yrs)`}
          value={`${formatCurrency(result.sustainableMonthlyIncome)}/mo`}
          detail={`Assumes ${(assumptions.distributionRate * 100).toFixed(1)}%/yr in retirement`}
        />
        <Stat
          label="Your target income would last"
          value={
            result.desiredIncomeIsSustainable ? "60+ years" : `${result.yearsAtDesiredIncome} years`
          }
          detail={`Drawing ${formatCurrency(desiredMonthlyIncome)}/mo`}
        />
      </div>

      {result.sustainableMonthlyIncome < desiredMonthlyIncome ? (
        <Alert variant="warning" title="A gap worth discussing">
          Your desired income exceeds the hypothetical sustainable level. Closing the gap usually
          means saving more, retiring later, adjusting the target — or adding guaranteed income
          sources such as annuities. Each path has trade-offs worth understanding.
        </Alert>
      ) : (
        <Alert variant="success" title="On track — under these assumptions">
          The hypothetical sustainable income meets your target. Real markets won&apos;t move in
          straight lines, so a written income plan still matters.
        </Alert>
      )}
    </div>
  );
}
