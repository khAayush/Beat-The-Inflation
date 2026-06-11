import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { DisclaimerNote } from "@/components/sections/disclaimer-note";
import { CalculatorShell } from "@/components/calculators/calculator-shell";
import { IulGrowthEstimator } from "@/components/calculators/iul-growth-estimator";
import { RetirementIncomeCalculator } from "@/components/calculators/retirement-income-calculator";
import { LifeNeedsCalculator } from "@/components/calculators/life-needs-calculator";
import { IulQuiz } from "@/components/calculators/iul-quiz";
import { prisma, tryDb } from "@/lib/prisma";
import {
  DEFAULT_IUL_ASSUMPTIONS,
  DEFAULT_RETIREMENT_ASSUMPTIONS,
  type IulAssumptions,
  type RetirementAssumptions,
} from "@/lib/calculators";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free Financial Tools & Calculators",
  description:
    "IUL growth estimator, retirement income calculator, life insurance needs calculator, and the 'Is IUL right for me?' quiz — free, no signup, clearly labeled as hypothetical.",
};

/** Admin-tunable assumptions, loaded from CalculatorConfig with safe defaults. */
async function loadAssumptions() {
  const configs = await tryDb(
    () => prisma.calculatorConfig.findMany({ where: { active: true } }),
    [],
  );
  const byKey = new Map(configs.map((c) => [c.key, c.assumptions as Record<string, number>]));
  const iul: IulAssumptions = { ...DEFAULT_IUL_ASSUMPTIONS, ...byKey.get("iul-growth") };
  const retirement: RetirementAssumptions = {
    ...DEFAULT_RETIREMENT_ASSUMPTIONS,
    ...byKey.get("retirement-income"),
  };
  return { iul, retirement };
}

export default async function ToolsPage() {
  const { iul, retirement } = await loadAssumptions();

  return (
    <div className="space-y-14 pb-20 sm:pb-28">
      <PageHero
        crumbs={[{ label: "Tools" }]}
        eyebrow="Interactive tools"
        title="Run your own numbers"
        description="Four free tools for understanding before deciding. Every output is a hypothetical illustration — useful for thinking, never a promise."
      />

      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        <CalculatorShell
          id="iul-growth"
          title="IUL Growth Estimator"
          description="Project hypothetical cash value across conservative, moderate, and favorable crediting scenarios, net of simplified policy costs."
        >
          <IulGrowthEstimator assumptions={iul} />
        </CalculatorShell>

        <CalculatorShell
          id="retirement-income"
          title="Retirement Income Calculator"
          description="Estimate your balance at retirement, the monthly income it could sustain, and how long your target income would actually last."
        >
          <RetirementIncomeCalculator assumptions={retirement} />
        </CalculatorShell>

        <CalculatorShell
          id="insurance-needs"
          title="Life Insurance Needs Calculator"
          description="A DIME-method estimate (Debt, Income, Mortgage, Education) of the coverage amount worth discussing with a professional."
        >
          <LifeNeedsCalculator />
        </CalculatorShell>

        <CalculatorShell
          id="iul-quiz"
          title="Is IUL Right for Me?"
          description="Five honest questions about your horizon, goals, and budget — with an answer that's allowed to be 'probably not.'"
        >
          <IulQuiz />
        </CalculatorShell>
      </div>

      <CtaBand
        title="Numbers raise questions. Good."
        description="Bring your results to a free conversation and we'll pressure-test the assumptions together — including the ones these tools simplify."
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <DisclaimerNote variant="calculator" />
      </div>
    </div>
  );
}
