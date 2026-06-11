/**
 * Canonical demo content for Beat The Inflation.
 *
 * Used in two places:
 *  1. prisma/seed.ts — seeds the database with this exact content.
 *  2. Public pages — graceful fallback when the database is unreachable,
 *     so the marketing site never renders empty.
 */

export interface FallbackCategory {
  name: string;
  slug: string;
  description: string;
}

export const FALLBACK_CATEGORIES: FallbackCategory[] = [
  {
    name: "Indexed Universal Life",
    slug: "iul",
    description: "How IUL policies work — crediting, caps, floors, and costs.",
  },
  {
    name: "Annuities",
    slug: "annuities",
    description: "Guaranteed income, principal protection, and annuity trade-offs.",
  },
  {
    name: "Retirement",
    slug: "retirement",
    description: "Building reliable income for the decades after your last paycheck.",
  },
  {
    name: "Wealth Transfer",
    slug: "wealth-transfer",
    description: "Passing assets to the next generation efficiently and intentionally.",
  },
  {
    name: "Financial Literacy",
    slug: "financial-literacy",
    description: "Foundations: inflation, compounding, taxes, and protection.",
  },
];

export interface FallbackArticle {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  categorySlug: string;
  type: "ARTICLE" | "GUIDE" | "VIDEO";
  tags: string[];
  readMinutes: number;
  featured: boolean;
  videoUrl?: string;
  downloadUrl?: string;
  publishedAt: string;
}

export const FALLBACK_ARTICLES: FallbackArticle[] = [
  {
    title: "How Indexed Universal Life Actually Works",
    slug: "how-indexed-universal-life-works",
    excerpt:
      "Caps, floors, participation rates — the mechanics of IUL crediting explained without jargon, plus the costs the brochures gloss over.",
    categorySlug: "iul",
    type: "ARTICLE",
    tags: ["IUL", "crediting", "basics"],
    readMinutes: 7,
    featured: true,
    publishedAt: "2026-04-02",
    content: `Indexed Universal Life (IUL) is permanent life insurance with a cash value account whose growth is linked to a market index, such as the S&P 500. You are not invested in the market itself. Instead, the insurance company credits interest to your cash value based on how the index performs, subject to limits the policy defines.

## The three numbers that matter

- **Floor** — the minimum credited rate, often 0%. In a year the index falls 20%, your credited interest is 0% rather than a loss.
- **Cap** — the maximum credited rate. If the cap is 10% and the index gains 18%, you are credited 10%.
- **Participation rate** — the share of index growth you receive. A 50% participation rate on a 12% index gain credits 6%.

These levers are how the carrier funds the downside protection. They can usually be adjusted by the carrier within contractual limits, which is why two illustrations of the "same" product can look very different.

## What the floor does not protect

A 0% floor protects the credited interest, not the whole policy. Cost of insurance charges, premium loads, and policy fees are deducted every year regardless of index performance. In a string of 0% years, cash value can decline. Understanding the fee schedule is as important as understanding the crediting method.

## Who tends to look at IUL

People with a long horizon (often 15+ years), a genuine need for a death benefit, and a preference for limited downside often explore IUL as a complement — not a replacement — to retirement accounts. Whether it fits **your** situation depends on funding level, policy design, and your alternatives.

This material is educational only and is not financial, legal, or tax advice. IUL policies involve fees, charges, and surrender periods. Review carrier materials and consult a licensed professional before making decisions.`,
  },
  {
    title: "Annuities, Explained in Plain Language",
    slug: "annuities-explained-plain-language",
    excerpt:
      "Fixed, indexed, variable, and MYGA — what each type of annuity actually does, and the questions to ask before buying one.",
    categorySlug: "annuities",
    type: "ARTICLE",
    tags: ["annuities", "retirement income", "basics"],
    readMinutes: 6,
    featured: true,
    publishedAt: "2026-03-18",
    content: `An annuity is a contract with an insurance company: you contribute money, and in exchange the insurer makes payments to you — either starting soon (immediate) or years later (deferred). The appeal is simple: it is one of the few tools that can convert savings into income you cannot outlive.

## The four common types

- **Fixed** — a declared interest rate, like a CD issued by an insurer. Predictable, simple.
- **Fixed Indexed (FIA)** — interest credited based on an index, with a floor and cap, similar in spirit to IUL crediting.
- **Variable** — your money is invested in subaccounts and can lose value; usually paired with optional income guarantees for a fee.
- **MYGA** — a multi-year guaranteed annuity that locks a rate for a set term, often 3 to 7 years.

## The questions that matter more than the type

Before any annuity, ask: What is the surrender period and charge schedule? What fees apply, including rider fees? What exactly is guaranteed, and what is projected? How is the income rider different from the account value? What happens to the money when I die?

A good annuity solves a specific problem — usually predictable lifetime income or principal protection. A poor fit usually comes from buying the product before defining the problem.

Educational content only; not financial advice. Guarantees are backed by the claims-paying ability of the issuing insurer. Consult a licensed professional about your situation.`,
  },
  {
    title: "The Quiet Tax: What Inflation Does to Unprotected Savings",
    slug: "what-inflation-does-to-savings",
    excerpt:
      "At 3% inflation, a dollar loses roughly half its purchasing power in 24 years. Here's how to think about protecting long-term money.",
    categorySlug: "financial-literacy",
    type: "ARTICLE",
    tags: ["inflation", "purchasing power", "planning"],
    readMinutes: 5,
    featured: true,
    publishedAt: "2026-05-06",
    content: `Inflation is the reason this platform is called Beat The Inflation. It is not dramatic. It does not show up as a loss on any statement. It simply makes every future dollar buy less than the dollar you saved.

## The arithmetic of erosion

At 3% average inflation, prices double roughly every 24 years. Money earning 0.5% in a savings account is not "safe" in any meaningful sense — it is losing about 2.5% of its purchasing power every year, reliably.

## Three honest responses

- **Own assets that can outpace inflation.** Historically that has meant equities, real assets, and certain insurance-based strategies with index-linked crediting — each with its own risks and costs.
- **Protect the income you will need.** For money you cannot afford to lose, tools with floors or guarantees trade some upside for certainty.
- **Mind taxes.** Inflation plus taxes is a double drag. Tax-deferred and tax-advantaged vehicles can keep more of the growth compounding for you.

There is no single right answer, and anyone who claims one product solves inflation is overselling. The right mix depends on your horizon, obligations, and tolerance for volatility.

Educational content only — not financial, legal, or tax advice.`,
  },
  {
    title: "A Beginner's Guide to IUL",
    slug: "beginners-guide-to-iul",
    excerpt:
      "A downloadable, plain-English walkthrough of Indexed Universal Life: what it is, what it costs, and how to read an illustration.",
    categorySlug: "iul",
    type: "GUIDE",
    tags: ["IUL", "guide", "download"],
    readMinutes: 12,
    featured: false,
    downloadUrl: "/guides/bti-beginners-guide-to-iul.pdf",
    publishedAt: "2026-02-10",
    content: `This guide walks through Indexed Universal Life from first principles: the difference between term and permanent coverage, how premiums are split between insurance costs and cash value, how index crediting works, and — critically — how to read a policy illustration without being misled by the rosiest column.

## What's inside

- The anatomy of an IUL policy, page by page
- Caps, floors, participation rates, and spreads, with worked examples
- The fee schedule: premium loads, cost of insurance, per-unit charges
- Funding strategy: why maximum-funded designs behave differently from minimum-funded ones
- Ten questions to ask before you sign anything

## How to use it

Read it before any sales conversation. The goal is not to make you an expert — it is to make sure the first illustration you see is not the first time you have encountered these concepts.

Download the PDF using the button above. As with everything we publish, this guide is educational only and is not a recommendation to buy any product.`,
  },
  {
    title: "Life Insurance as a Wealth Transfer Vehicle",
    slug: "life-insurance-wealth-transfer",
    excerpt:
      "Why permanent life insurance is one of the most-used tools for passing wealth between generations — and where its limits are.",
    categorySlug: "wealth-transfer",
    type: "ARTICLE",
    tags: ["wealth transfer", "legacy", "estate"],
    readMinutes: 6,
    featured: false,
    publishedAt: "2026-03-02",
    content: `Most assets pass to heirs with friction: probate timelines, income taxes on inherited retirement accounts, capital gains questions, and family logistics. Life insurance death benefits are different in three specific ways.

## Three structural advantages

- **Generally income-tax-free to beneficiaries.** Under current U.S. law, death benefits are usually received free of federal income tax.
- **Bypasses probate.** Paid directly to named beneficiaries, typically in weeks rather than months.
- **Creates liquidity exactly when it's needed.** Estates rich in property or business value are often poor in cash; a death benefit can pay obligations without forcing a sale.

## Where the limits are

Insurance is not free — the leverage comes from premiums paid over time and depends on insurability and policy performance. Large estates may face estate-tax questions where ownership structure (for example, an irrevocable life insurance trust) matters; that is attorney territory, not agent territory.

## The practical takeaway

If part of your savings is genuinely earmarked for the next generation, it is worth comparing what those dollars do in a taxable account versus inside a policy. Sometimes the answer is insurance; sometimes it is not. The comparison is the point.

Educational content only. Not legal or tax advice — estate planning decisions should involve a qualified attorney and tax professional.`,
  },
  {
    title: "Beneficiary Designations: The 20-Minute Estate Plan Checkup",
    slug: "beneficiary-designation-checkup",
    excerpt:
      "Beneficiary forms override wills — and outdated ones are among the most common and costly estate mistakes. A simple checklist.",
    categorySlug: "wealth-transfer",
    type: "ARTICLE",
    tags: ["beneficiaries", "estate", "checklist"],
    readMinutes: 4,
    featured: false,
    publishedAt: "2026-01-22",
    content: `Your will does not control your life insurance, retirement accounts, or annuities. Beneficiary designations do — and they win even when they contradict the will. That makes a 20-minute review one of the highest-value planning tasks that exists.

## The checklist

- **List every account with a beneficiary form**: life insurance, 401(k)s, IRAs, annuities, HSAs, payable-on-death bank accounts.
- **Confirm primary and contingent beneficiaries** on each. A missing contingent is the most common gap.
- **Check after every life event**: marriage, divorce, births, deaths. Ex-spouses remain beneficiaries surprisingly often.
- **Avoid naming minors directly.** Insurers cannot pay minors; a court-appointed custodian may control funds until adulthood. Trusts or custodial arrangements handle this better.
- **Name people, not "my estate",** unless advised otherwise — routing proceeds through the estate can forfeit probate avoidance.

## When to get help

Blended families, special-needs dependents, business interests, and taxable estates all justify professional guidance. For everyone else, the basic review above prevents the majority of real-world failures.

Educational content only — not legal advice. Consult an estate planning attorney for your specific situation.`,
  },
  {
    title: "Annuity Basics: A Pre-Purchase Checklist",
    slug: "annuity-basics-guide",
    excerpt:
      "A downloadable checklist covering surrender schedules, rider fees, and the eight questions to ask before signing an annuity contract.",
    categorySlug: "annuities",
    type: "GUIDE",
    tags: ["annuities", "guide", "download"],
    readMinutes: 10,
    featured: false,
    downloadUrl: "/guides/bti-annuity-basics.pdf",
    publishedAt: "2026-02-24",
    content: `Annuities are long-term contracts, and the costs of unwinding a poor fit are real: surrender charges commonly run 5 to 10 years. This checklist exists so the important questions get asked before signing, not after.

## What's inside

- A one-page map of annuity types and what each is actually for
- How surrender schedules work, with a sample year-by-year table
- Income riders: what the "roll-up rate" does and does not mean
- Tax treatment basics: deferral, exclusion ratios, and inherited annuities
- The eight questions to ask any agent — and the answers that should worry you

## A note on suitability

Regulators require that annuity recommendations be suitable for your situation. Treat that as a floor, not a ceiling: the standard you should hold is "demonstrably better than my alternatives," and the checklist is designed to surface that comparison.

Download the PDF above. Educational only; not a recommendation of any product.`,
  },
  {
    title: "Understanding IUL Crediting: Watch the Whiteboard Session",
    slug: "iul-crediting-whiteboard-video",
    excerpt:
      "A 14-minute whiteboard walkthrough of how index crediting, caps, and floors interact across good years and bad ones.",
    categorySlug: "iul",
    type: "VIDEO",
    tags: ["IUL", "video", "crediting"],
    readMinutes: 14,
    featured: false,
    videoUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    publishedAt: "2026-04-20",
    content: `This whiteboard session walks through five hypothetical index years — up 18%, up 6%, down 12%, flat, up 25% — and shows exactly what a policy with a 0% floor and 10% cap would credit in each, including how fees land on the result.

## What the session covers

- Why the credited rate is not the index return
- The sequence-of-returns picture: how floors change the shape of bad decades
- A side-by-side of the same contributions in a taxable index fund versus an IUL design, with honest assumptions in both columns
- Where the illustration software's default assumptions tend to flatter the result

## Transcript

A full transcript is available below the video for accessibility, per our content standards. If you prefer reading, the companion article "How Indexed Universal Life Actually Works" covers the same ground.

Hypothetical figures are for education only and are not a projection of any actual product's performance.`,
  },
  {
    title: "Retirement Income: Turning a Balance Into a Paycheck",
    slug: "retirement-income-balance-into-paycheck",
    excerpt:
      "The retirement problem isn't reaching a number — it's converting that number into income that survives markets, taxes, and time.",
    categorySlug: "retirement",
    type: "ARTICLE",
    tags: ["retirement", "income planning", "annuities"],
    readMinutes: 8,
    featured: false,
    publishedAt: "2026-05-14",
    content: `Accumulation gets all the attention, but the harder engineering problem is decumulation: turning a finite balance into monthly income that lasts an unknown number of years, through unknown markets, alongside inflation.

## The three income layers

- **Guaranteed floor** — Social Security, pensions, and (for some) annuity income. This layer pays the non-negotiable bills regardless of markets.
- **Flexible portfolio income** — withdrawals from investment accounts, adjusted in bad years.
- **Reserve and legacy assets** — cash buffers, home equity, and life insurance, which absorb shocks and carry intentions to heirs.

## Why sequence of returns matters

Two retirees with identical average returns can have wildly different outcomes if one retires into a bear market. Withdrawing from a falling portfolio locks in losses. This is the specific risk that income floors, cash buffers, and products with guarantees are designed to blunt — at a price.

## The honest framing

Every guarantee costs expected return; every dollar of upside carries risk. Good retirement income planning is not about finding the magic product — it is about deciding which risks you personally cannot afford, and paying only for protection against those.

Educational content only; not financial advice. Run your own numbers with our Retirement Income Calculator, then pressure-test them with a licensed professional.`,
  },
];

export interface FallbackPartner {
  name: string;
  slug: string;
  description: string;
  category: string;
  featured: boolean;
  sortOrder: number;
}

/**
 * Placeholder institutions. Replace with real carrier names and logos only
 * after written permission is on file, per insurance advertising rules.
 */
export const FALLBACK_PARTNERS: FallbackPartner[] = [
  {
    name: "Meridian Life Insurance Co.",
    slug: "meridian-life",
    description:
      "A national carrier focused on indexed universal life with a long-rated history of policyholder service.",
    category: "Life Insurance",
    featured: true,
    sortOrder: 1,
  },
  {
    name: "Northgate Financial Group",
    slug: "northgate-financial",
    description:
      "Retirement-income specialists offering fixed and fixed-indexed annuities across all 50 states.",
    category: "Annuities",
    featured: true,
    sortOrder: 2,
  },
  {
    name: "Cornerstone Mutual",
    slug: "cornerstone-mutual",
    description:
      "A mutual insurer known for conservative product design and straightforward policy illustrations.",
    category: "Life Insurance",
    featured: true,
    sortOrder: 3,
  },
  {
    name: "Atlas Annuity Group",
    slug: "atlas-annuity",
    description:
      "Issuer of multi-year guaranteed annuities (MYGAs) with competitive rate guarantees.",
    category: "Annuities",
    featured: false,
    sortOrder: 4,
  },
  {
    name: "Harborview Life & Legacy",
    slug: "harborview-life",
    description:
      "Estate-focused life products, including survivorship policies used in generational planning.",
    category: "Wealth Transfer",
    featured: false,
    sortOrder: 5,
  },
  {
    name: "Summit National Insurance",
    slug: "summit-national",
    description:
      "Broad portfolio of term and permanent coverage with living-benefit riders.",
    category: "Life Insurance",
    featured: false,
    sortOrder: 6,
  },
];

export interface FallbackTestimonial {
  quote: string;
  authorName: string;
  authorContext: string;
  approved: boolean;
  sortOrder: number;
}

/**
 * Compliance-safe placeholders: no performance claims, no predictions.
 * Real testimonials require written consent and compliance approval.
 */
export const FALLBACK_TESTIMONIALS: FallbackTestimonial[] = [
  {
    quote:
      "Nobody had ever actually explained how the cap and floor worked. After one session I finally understood what I'd been paying for — and what to ask next.",
    authorName: "Danielle R.",
    authorContext: "Educator, Texas",
    approved: true,
    sortOrder: 1,
  },
  {
    quote:
      "We came in asking about one product and left with a clearer picture of our whole retirement income plan. No pressure, just patient explanations.",
    authorName: "Marcus & Elena T.",
    authorContext: "Pre-retirees, Georgia",
    approved: true,
    sortOrder: 2,
  },
  {
    quote:
      "The beneficiary checkup alone was worth the meeting. Twenty minutes fixed something that would have been a mess for my kids.",
    authorName: "Pauline W.",
    authorContext: "Small business owner, Ohio",
    approved: true,
    sortOrder: 3,
  },
];

export interface FallbackDisclosure {
  key: string;
  title: string;
  body: string;
  placement: "GLOBAL_FOOTER" | "CALCULATOR" | "EDUCATION" | "CONTACT" | "LEGAL";
}

export const FALLBACK_DISCLOSURES: FallbackDisclosure[] = [
  {
    key: "educational-only",
    title: "Educational purposes only",
    body:
      "Beat The Inflation (BTI) provides general financial education. Nothing on this site constitutes financial, legal, or tax advice, and nothing is an offer or application for insurance. Consult licensed professionals about your specific situation.",
    placement: "GLOBAL_FOOTER",
  },
  {
    key: "product-limits",
    title: "Product fees and limitations",
    body:
      "Indexed Universal Life and annuity products involve fees, charges, and surrender periods, and may not be suitable for everyone. Guarantees are backed solely by the claims-paying ability of the issuing insurance carrier. Review all carrier materials carefully before purchasing.",
    placement: "GLOBAL_FOOTER",
  },
  {
    key: "not-fdic",
    title: "Not FDIC insured",
    body:
      "Insurance products are not FDIC insured, are not bank guaranteed, and — for variable products — may lose value.",
    placement: "GLOBAL_FOOTER",
  },
  {
    key: "marketing-org",
    title: "About BTI",
    body:
      "Beat The Inflation is a financial education and marketing organization. BTI does not issue insurance products; products are offered through licensed professionals appointed with affiliated insurance carriers. Carrier names shown in demo content are placeholders pending partner permissions.",
    placement: "GLOBAL_FOOTER",
  },
  {
    key: "calculator-hypothetical",
    title: "Hypothetical illustration",
    body:
      "Results are hypothetical illustrations and not guarantees of future performance. Calculations use simplified assumptions that will differ from any actual product. Speak with a licensed professional for a personalized analysis.",
    placement: "CALCULATOR",
  },
  {
    key: "testimonial-note",
    title: "Testimonial disclosure",
    body:
      "Testimonials reflect individual experiences with educational consultations, are voluntarily provided without compensation unless otherwise disclosed, and do not predict outcomes or product performance.",
    placement: "LEGAL",
  },
];

export interface FallbackCalculatorConfig {
  key: string;
  name: string;
  description: string;
  assumptions: Record<string, number>;
}

export const FALLBACK_CALCULATOR_CONFIGS: FallbackCalculatorConfig[] = [
  {
    key: "iul-growth",
    name: "IUL Growth Estimator",
    description: "Scenario rates and cost assumptions for the IUL estimator.",
    assumptions: { lowRate: 0.03, midRate: 0.055, highRate: 0.07, feeDrag: 0.01, premiumLoad: 0.12 },
  },
  {
    key: "retirement-income",
    name: "Retirement Income Calculator",
    description: "Growth and distribution assumptions for the income projection.",
    assumptions: { accumulationRate: 0.05, distributionRate: 0.04, incomeYears: 25 },
  },
  {
    key: "insurance-needs",
    name: "Life Insurance Needs Calculator",
    description: "DIME-method defaults.",
    assumptions: { defaultIncomeYears: 10 },
  },
  {
    key: "iul-quiz",
    name: "Is IUL Right for Me? Quiz",
    description: "Score thresholds for the suitability-style education quiz.",
    assumptions: { strongThreshold: 11, possibleThreshold: 6 },
  },
];
