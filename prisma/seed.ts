/**
 * Seed script for the BTI platform.
 * Run with: npx prisma db seed   (wired in prisma.config.ts)
 *
 * Demo content is shared with the public-site fallback layer
 * (src/lib/fallback-content.ts) so the site looks identical with or
 * without a database.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  FALLBACK_ARTICLES,
  FALLBACK_CALCULATOR_CONFIGS,
  FALLBACK_CATEGORIES,
  FALLBACK_DISCLOSURES,
  FALLBACK_PARTNERS,
  FALLBACK_TESTIMONIALS,
} from "../src/lib/fallback-content";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" }),
});

async function main() {
  const password = process.env.SEED_USER_PASSWORD ?? "ChangeMe-BTI-2026!";
  const passwordHash = await bcrypt.hash(password, 12);

  // ---------- Users ----------
  const [admin, editor, reviewer] = await Promise.all([
    prisma.user.upsert({
      where: { email: "admin@bti.example" },
      update: {},
      create: { name: "Avery Admin", email: "admin@bti.example", passwordHash, role: "ADMIN" },
    }),
    prisma.user.upsert({
      where: { email: "editor@bti.example" },
      update: {},
      create: { name: "Eli Editor", email: "editor@bti.example", passwordHash, role: "EDITOR" },
    }),
    prisma.user.upsert({
      where: { email: "compliance@bti.example" },
      update: {},
      create: {
        name: "Casey Compliance",
        email: "compliance@bti.example",
        passwordHash,
        role: "COMPLIANCE_REVIEWER",
      },
    }),
  ]);
  console.log("Seeded users: admin, editor, compliance reviewer");

  // ---------- Categories ----------
  const categoryIdBySlug = new Map<string, string>();
  for (const category of FALLBACK_CATEGORIES) {
    const row = await prisma.resourceCategory.upsert({
      where: { slug: category.slug },
      update: { name: category.name, description: category.description },
      create: category,
    });
    categoryIdBySlug.set(category.slug, row.id);
  }
  console.log(`Seeded ${FALLBACK_CATEGORIES.length} categories`);

  // ---------- Published articles (with approval trail) ----------
  for (const article of FALLBACK_ARTICLES) {
    const row = await prisma.resourceArticle.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        type: article.type,
        categoryId: categoryIdBySlug.get(article.categorySlug)!,
        authorId: editor.id,
        tags: article.tags,
        readMinutes: article.readMinutes,
        videoUrl: article.videoUrl,
        downloadUrl: article.downloadUrl,
        featured: article.featured,
        status: "APPROVED",
        publishedAt: new Date(article.publishedAt),
      },
    });
    const existingReview = await prisma.complianceReview.findFirst({
      where: { articleId: row.id },
    });
    if (!existingReview) {
      await prisma.complianceReview.create({
        data: {
          articleId: row.id,
          reviewerId: reviewer.id,
          decision: "APPROVED",
          comment: "Reviewed for compliance: disclosures present, no performance guarantees.",
        },
      });
    }
  }
  console.log(`Seeded ${FALLBACK_ARTICLES.length} published articles`);

  // ---------- Workflow demo: one draft + one pending review ----------
  await prisma.resourceArticle.upsert({
    where: { slug: "draft-roth-conversions-and-iul" },
    update: {},
    create: {
      title: "Roth Conversions and IUL: A Tax-Diversification Conversation",
      slug: "draft-roth-conversions-and-iul",
      excerpt:
        "Working draft comparing Roth conversion ladders with max-funded IUL as tax-diversification tools.",
      content:
        "## Draft outline\n\nThis draft compares Roth conversion ladders and max-funded IUL designs as tax-diversification tools for high savers.\n\n- When conversion brackets beat insurance costs\n- When insurability and the death benefit tip the math\n- The honest middle: both, sized correctly",
      type: "ARTICLE",
      categoryId: categoryIdBySlug.get("retirement")!,
      authorId: editor.id,
      tags: ["draft", "taxes"],
      readMinutes: 6,
      status: "DRAFT",
    },
  });

  const pendingArticle = await prisma.resourceArticle.upsert({
    where: { slug: "pending-annuity-ladders-explained" },
    update: {},
    create: {
      title: "Annuity Ladders: Spreading Rate Risk Across Years",
      slug: "pending-annuity-ladders-explained",
      excerpt:
        "How laddering MYGAs across maturities manages reinvestment risk — submitted for compliance review.",
      content:
        "## The idea\n\nInstead of locking one rate for seven years, a ladder splits the money across 3-, 5-, and 7-year MYGAs so a slice matures — and can be re-priced — on a schedule.\n\n## Why it helps\n\n- Reduces the bet on any single rate environment\n- Creates predictable liquidity windows without surrender charges\n- Keeps the average yield competitive across cycles\n\nAs always: surrender schedules, carrier strength, and tax treatment first.",
      type: "ARTICLE",
      categoryId: categoryIdBySlug.get("annuities")!,
      authorId: editor.id,
      tags: ["annuities", "MYGA"],
      readMinutes: 5,
      status: "PENDING_REVIEW",
    },
  });
  const pendingReview = await prisma.complianceReview.findFirst({
    where: { articleId: pendingArticle.id, decision: "PENDING" },
  });
  if (!pendingReview) {
    await prisma.complianceReview.create({
      data: { articleId: pendingArticle.id, decision: "PENDING" },
    });
  }
  console.log("Seeded workflow demo articles (1 draft, 1 pending review)");

  // ---------- Partners ----------
  for (const partner of FALLBACK_PARTNERS) {
    await prisma.partner.upsert({
      where: { slug: partner.slug },
      update: {},
      create: partner,
    });
  }
  console.log(`Seeded ${FALLBACK_PARTNERS.length} partners`);

  // ---------- Testimonials ----------
  const testimonialCount = await prisma.testimonial.count();
  if (testimonialCount === 0) {
    await prisma.testimonial.createMany({ data: FALLBACK_TESTIMONIALS });
  }
  console.log(`Seeded ${FALLBACK_TESTIMONIALS.length} testimonials`);

  // ---------- Disclosures ----------
  for (const disclosure of FALLBACK_DISCLOSURES) {
    await prisma.disclosure.upsert({
      where: { key: disclosure.key },
      update: { title: disclosure.title, body: disclosure.body, placement: disclosure.placement },
      create: disclosure,
    });
  }
  console.log(`Seeded ${FALLBACK_DISCLOSURES.length} disclosures`);

  // ---------- Calculator configs ----------
  for (const config of FALLBACK_CALCULATOR_CONFIGS) {
    await prisma.calculatorConfig.upsert({
      where: { key: config.key },
      update: {},
      create: {
        key: config.key,
        name: config.name,
        description: config.description,
        assumptions: config.assumptions,
      },
    });
  }
  console.log(`Seeded ${FALLBACK_CALCULATOR_CONFIGS.length} calculator configs`);

  // ---------- Site settings ----------
  const settings: [string, string, string][] = [
    ["site.tagline", "Education first. Legacy always.", "branding"],
    ["contact.email", "hello@beattheinflation.example", "contact"],
    ["contact.phone", "(555) 010-0114", "contact"],
    [
      "compliance.license_line",
      "Educational content reviewed by licensed insurance professionals. License number(s): [pending — replace with state license numbers before launch].",
      "compliance",
    ],
    [
      "compliance.testimonial_note",
      "Testimonials reflect individual experiences with educational consultations and do not predict outcomes or product performance.",
      "compliance",
    ],
  ];
  for (const [key, value, group] of settings) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value, group },
    });
  }
  console.log(`Seeded ${settings.length} site settings`);

  // ---------- Demo leads / appointments / inquiries ----------
  if ((await prisma.lead.count()) === 0) {
    await prisma.lead.createMany({
      data: [
        {
          fullName: "Jordan Mills",
          email: "jordan.mills@example.com",
          phone: "(555) 014-2231",
          state: "Texas",
          interests: ["IUL"],
          bestTime: "Evening (4–6)",
          message: "Saw the IUL estimator — want to understand the fee side better.",
          consent: true,
          status: "NEW",
        },
        {
          fullName: "Priya Natarajan",
          email: "priya.n@example.com",
          state: "Georgia",
          interests: ["ANNUITIES", "WEALTH_TRANSFER"],
          bestTime: "Morning (9–12)",
          message: "Recently retired; comparing a MYGA ladder to staying in bonds.",
          consent: true,
          status: "CONTACTED",
        },
        {
          fullName: "Sam & Dana Whitfield",
          email: "whitfields@example.com",
          phone: "(555) 019-8804",
          state: "Ohio",
          interests: ["NOT_SURE"],
          message: "New parents — not sure where to start, honestly.",
          consent: true,
          status: "QUALIFIED",
        },
      ],
    });
    console.log("Seeded 3 demo leads");
  }

  if ((await prisma.appointmentRequest.count()) === 0) {
    await prisma.appointmentRequest.createMany({
      data: [
        {
          name: "Jordan Mills",
          email: "jordan.mills@example.com",
          state: "Texas",
          topic: "Indexed Universal Life (IUL)",
          preferredDate: new Date(Date.now() + 7 * 24 * 3600 * 1000),
          preferredTime: "Evening (4–6)",
          consent: true,
          status: "REQUESTED",
        },
        {
          name: "Priya Natarajan",
          email: "priya.n@example.com",
          state: "Georgia",
          topic: "Annuities & retirement income",
          preferredDate: new Date(Date.now() + 3 * 24 * 3600 * 1000),
          preferredTime: "Morning (9–12)",
          consent: true,
          status: "CONFIRMED",
        },
      ],
    });
    console.log("Seeded 2 demo appointment requests");
  }

  if ((await prisma.contactInquiry.count()) === 0) {
    await prisma.contactInquiry.create({
      data: {
        name: "Lena Ortiz",
        email: "lena.ortiz@example.com",
        subject: "Guide download question",
        message: "Is the annuity checklist updated for current surrender schedules?",
      },
    });
    console.log("Seeded 1 demo inquiry");
  }

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: "seed.run",
      entityType: "System",
      meta: { note: "Initial demo content seeded" },
    },
  });

  console.log("\nSeed complete. Demo logins (password = SEED_USER_PASSWORD):");
  console.log("  admin@bti.example / editor@bti.example / compliance@bti.example");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
