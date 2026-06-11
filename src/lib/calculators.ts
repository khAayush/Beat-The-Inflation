/**
 * Calculator engines for the BTI education tools.
 *
 * Every function here produces HYPOTHETICAL, ILLUSTRATIVE figures only.
 * Assumptions are passed in (and seeded in CalculatorConfig) so they can be
 * tuned by an admin without touching the math.
 */

// ---------- IUL Growth Estimator ----------

export interface IulAssumptions {
  /** Annual credited rates for the three illustrative scenarios. */
  lowRate: number;
  midRate: number;
  highRate: number;
  /** Approximate annual policy charges as a fraction of cash value. */
  feeDrag: number;
  /** Fraction of each premium consumed by loads/cost of insurance. */
  premiumLoad: number;
}

export const DEFAULT_IUL_ASSUMPTIONS: IulAssumptions = {
  lowRate: 0.03,
  midRate: 0.055,
  highRate: 0.07,
  feeDrag: 0.01,
  premiumLoad: 0.12,
};

export interface IulInputs {
  age: number;
  monthlyPremium: number;
  years: number;
}

export interface IulYearPoint {
  year: number;
  age: number;
  low: number;
  mid: number;
  high: number;
  contributed: number;
}

export function estimateIulGrowth(
  inputs: IulInputs,
  assumptions: IulAssumptions = DEFAULT_IUL_ASSUMPTIONS,
): IulYearPoint[] {
  const annualPremium = inputs.monthlyPremium * 12;
  const netPremium = annualPremium * (1 - assumptions.premiumLoad);
  const rates = [assumptions.lowRate, assumptions.midRate, assumptions.highRate];

  const points: IulYearPoint[] = [];
  const values = [0, 0, 0];

  for (let year = 1; year <= inputs.years; year++) {
    for (let i = 0; i < rates.length; i++) {
      const grown = (values[i] + netPremium) * (1 + rates[i] - assumptions.feeDrag);
      values[i] = Math.max(0, grown);
    }
    points.push({
      year,
      age: inputs.age + year,
      low: Math.round(values[0]),
      mid: Math.round(values[1]),
      high: Math.round(values[2]),
      contributed: Math.round(annualPremium * year),
    });
  }
  return points;
}

// ---------- Retirement Income Calculator ----------

export interface RetirementAssumptions {
  /** Assumed annual growth while saving. */
  accumulationRate: number;
  /** Assumed annual growth while drawing income. */
  distributionRate: number;
  /** Income horizon (years) used for the sustainable-income estimate. */
  incomeYears: number;
}

export const DEFAULT_RETIREMENT_ASSUMPTIONS: RetirementAssumptions = {
  accumulationRate: 0.05,
  distributionRate: 0.04,
  incomeYears: 25,
};

export interface RetirementInputs {
  currentSavings: number;
  monthlyContribution: number;
  currentAge: number;
  retirementAge: number;
  desiredMonthlyIncome: number;
}

export interface RetirementResult {
  projectedBalance: number;
  /** Level monthly income the balance could support for `incomeYears`. */
  sustainableMonthlyIncome: number;
  /** How long the balance would last at the desired income (capped at 60). */
  yearsAtDesiredIncome: number;
  desiredIncomeIsSustainable: boolean;
}

export function estimateRetirementIncome(
  inputs: RetirementInputs,
  assumptions: RetirementAssumptions = DEFAULT_RETIREMENT_ASSUMPTIONS,
): RetirementResult {
  const yearsToRetirement = Math.max(0, inputs.retirementAge - inputs.currentAge);
  const monthlyAccumRate = assumptions.accumulationRate / 12;
  const months = yearsToRetirement * 12;

  let balance = inputs.currentSavings;
  for (let m = 0; m < months; m++) {
    balance = balance * (1 + monthlyAccumRate) + inputs.monthlyContribution;
  }
  const projectedBalance = Math.round(balance);

  // Level payment that exhausts the balance over the income horizon (annuity formula).
  const r = assumptions.distributionRate / 12;
  const n = assumptions.incomeYears * 12;
  const sustainableMonthlyIncome =
    r === 0 ? balance / n : (balance * r) / (1 - Math.pow(1 + r, -n));

  // Simulate drawdown at the desired income.
  let drawBalance = balance;
  let monthsLasted = 0;
  const maxMonths = 60 * 12;
  while (drawBalance > 0 && monthsLasted < maxMonths) {
    drawBalance = drawBalance * (1 + r) - inputs.desiredMonthlyIncome;
    monthsLasted++;
  }

  return {
    projectedBalance,
    sustainableMonthlyIncome: Math.round(sustainableMonthlyIncome),
    yearsAtDesiredIncome: Math.round((monthsLasted / 12) * 10) / 10,
    desiredIncomeIsSustainable: monthsLasted >= maxMonths,
  };
}

// ---------- Life Insurance Needs (DIME-style) ----------

export interface NeedsInputs {
  annualIncome: number;
  incomeYears: number;
  debts: number;
  mortgageBalance: number;
  educationCosts: number;
  existingCoverage: number;
  liquidSavings: number;
}

export interface NeedsResult {
  incomeReplacement: number;
  totalObligations: number;
  offsets: number;
  recommendedCoverage: number;
}

export function estimateInsuranceNeeds(inputs: NeedsInputs): NeedsResult {
  const incomeReplacement = inputs.annualIncome * inputs.incomeYears;
  const totalObligations =
    incomeReplacement + inputs.debts + inputs.mortgageBalance + inputs.educationCosts;
  const offsets = inputs.existingCoverage + inputs.liquidSavings;
  const recommendedCoverage = Math.max(0, totalObligations - offsets);
  return {
    incomeReplacement,
    totalObligations,
    offsets,
    // Round to the nearest $25k — precision would imply false accuracy.
    recommendedCoverage: Math.round(recommendedCoverage / 25_000) * 25_000,
  };
}

// ---------- "Is IUL Right for Me?" quiz ----------

export interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; points: number }[];
}

export const IUL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "horizon",
    question: "How long could you leave money working before you need it?",
    options: [
      { label: "Less than 5 years", points: 0 },
      { label: "5–10 years", points: 1 },
      { label: "10–20 years", points: 2 },
      { label: "20+ years", points: 3 },
    ],
  },
  {
    id: "protection",
    question: "How important is a death benefit for the people who depend on you?",
    options: [
      { label: "Not a priority right now", points: 0 },
      { label: "Somewhat important", points: 1 },
      { label: "Important", points: 2 },
      { label: "Essential — it's why I'm here", points: 3 },
    ],
  },
  {
    id: "volatility",
    question: "How do you feel about market downturns affecting your savings?",
    options: [
      { label: "I'm comfortable riding out losses", points: 1 },
      { label: "I can tolerate some volatility", points: 2 },
      { label: "I strongly prefer downside protection", points: 3 },
      { label: "I'm not sure", points: 1 },
    ],
  },
  {
    id: "funding",
    question: "Could you commit to consistent contributions for at least 10 years?",
    options: [
      { label: "No — my budget is stretched", points: 0 },
      { label: "Probably, with some flexibility", points: 2 },
      { label: "Yes, comfortably", points: 3 },
      { label: "Yes, and I could increase over time", points: 3 },
    ],
  },
  {
    id: "goals",
    question: "Which goal sounds most like you?",
    options: [
      { label: "Maximize short-term returns", points: 0 },
      { label: "Supplement retirement income tax-efficiently", points: 3 },
      { label: "Leave a legacy for my family", points: 3 },
      { label: "Just exploring my options", points: 1 },
    ],
  },
];

export interface QuizResult {
  score: number;
  maxScore: number;
  tier: "strong" | "possible" | "explore";
  headline: string;
  summary: string;
}

export function scoreIulQuiz(answers: number[]): QuizResult {
  const score = IUL_QUIZ_QUESTIONS.reduce((sum, q, i) => {
    const choice = q.options[answers[i]];
    return sum + (choice ? choice.points : 0);
  }, 0);
  const maxScore = IUL_QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + Math.max(...q.options.map((o) => o.points)),
    0,
  );

  if (score >= 11) {
    return {
      score,
      maxScore,
      tier: "strong",
      headline: "IUL concepts may align well with your goals",
      summary:
        "Your answers suggest a long horizon, a need for protection, and a preference for downside limits — the situations where Indexed Universal Life is most often discussed. A licensed professional can review whether a specific policy design actually fits your budget and objectives.",
    };
  }
  if (score >= 6) {
    return {
      score,
      maxScore,
      tier: "possible",
      headline: "IUL might fit — alongside other options",
      summary:
        "Some of your goals overlap with what IUL is designed to do, but other tools (term insurance, employer plans, annuities) could fit as well or better. A short conversation can help you compare them side by side.",
    };
  }
  return {
    score,
    maxScore,
    tier: "explore",
    headline: "Other strategies may serve you better first",
    summary:
      "Based on your answers, simpler or more flexible options may be a better starting point. That's a useful result — knowing what not to buy is half of good planning. We're happy to walk through alternatives with no obligation.",
  };
}
