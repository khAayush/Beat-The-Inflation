"use client";

import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { estimateIulGrowth, type IulAssumptions } from "@/lib/calculators";
import { formatCurrency } from "@/lib/utils";
import { RangeField } from "@/components/calculators/range-field";
import { Stat } from "@/components/ui/stat";

const CHART_COLORS = {
  low: "#8a93a0",
  mid: "#a8842f",
  high: "#1f5fa8",
  contributed: "#56606d",
};

export function IulGrowthEstimator({ assumptions }: { assumptions: IulAssumptions }) {
  const [age, setAge] = useState(35);
  const [monthlyPremium, setMonthlyPremium] = useState(500);
  const [years, setYears] = useState(25);

  const points = useMemo(
    () => estimateIulGrowth({ age, monthlyPremium, years }, assumptions),
    [age, monthlyPremium, years, assumptions],
  );
  const final = points[points.length - 1];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-3">
        <RangeField label="Current age" value={age} onChange={setAge} min={18} max={65} />
        <RangeField
          label="Monthly premium"
          value={monthlyPremium}
          onChange={setMonthlyPremium}
          min={100}
          max={3000}
          step={50}
          format={(v) => formatCurrency(v)}
        />
        <RangeField label="Years to project" value={years} onChange={setYears} min={5} max={40} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label={`Conservative (${(assumptions.lowRate * 100).toFixed(1)}%/yr)`}
          value={formatCurrency(final.low)}
          detail={`Hypothetical cash value at age ${final.age}`}
        />
        <Stat
          label={`Moderate (${(assumptions.midRate * 100).toFixed(1)}%/yr)`}
          value={formatCurrency(final.mid)}
          detail={`vs. ${formatCurrency(final.contributed)} contributed`}
        />
        <Stat
          label={`Favorable (${(assumptions.highRate * 100).toFixed(1)}%/yr)`}
          value={formatCurrency(final.high)}
          detail="Upper illustrative scenario"
        />
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-ink">
          Hypothetical cash value range over {years} years
        </h4>
        <div className="h-72 w-full" role="img" aria-label={`Line chart of hypothetical IUL cash value over ${years} years across three scenarios.`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="age"
                tick={{ fontSize: 12, fill: "var(--ink-faint)" }}
                stroke="var(--border-strong)"
                label={{ value: "Age", position: "insideBottomRight", offset: -2, fontSize: 12, fill: "var(--ink-faint)" }}
              />
              <YAxis
                tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                tick={{ fontSize: 12, fill: "var(--ink-faint)" }}
                stroke="var(--border-strong)"
                width={56}
              />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value))}
                labelFormatter={(label) => `Age ${label}`}
                contentStyle={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  color: "var(--ink)",
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="low" name="Conservative" stroke={CHART_COLORS.low} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="mid" name="Moderate" stroke={CHART_COLORS.mid} strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="high" name="Favorable" stroke={CHART_COLORS.high} strokeWidth={2} dot={false} />
              <Line
                type="monotone"
                dataKey="contributed"
                name="Total contributed"
                stroke={CHART_COLORS.contributed}
                strokeWidth={1.5}
                strokeDasharray="6 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
