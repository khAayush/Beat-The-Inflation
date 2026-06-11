"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { articleSchema, reviewSchema, settingSchema } from "@/lib/validators";
import type { ActionResult } from "@/lib/actions/public";
import type { Prisma } from "@/generated/prisma/client";

async function audit(
  userId: string,
  action: string,
  entityType: string,
  entityId?: string,
  meta?: Prisma.InputJsonValue,
) {
  try {
    await prisma.auditLog.create({
      data: { userId, action, entityType, entityId, meta },
    });
  } catch {
    // Audit logging must never break the primary operation.
  }
}

// ---------- Articles ----------

function parseTags(tags?: string): string[] {
  return (tags ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export async function saveArticle(
  articleId: string | null,
  input: unknown,
): Promise<ActionResult & { id?: string }> {
  const { userId } = await requireRole("ADMIN", "EDITOR");
  const parsed = articleSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid article" };
  }
  const data = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    excerpt: parsed.data.excerpt,
    content: parsed.data.content,
    categoryId: parsed.data.categoryId,
    type: parsed.data.type,
    tags: parseTags(parsed.data.tags),
    videoUrl: parsed.data.videoUrl || null,
    downloadUrl: parsed.data.downloadUrl || null,
    featured: parsed.data.featured ?? false,
  };

  try {
    let id = articleId;
    if (articleId) {
      await prisma.resourceArticle.update({ where: { id: articleId }, data });
      await audit(userId, "article.update", "ResourceArticle", articleId);
    } else {
      const created = await prisma.resourceArticle.create({
        data: { ...data, authorId: userId, status: "DRAFT" },
      });
      id = created.id;
      await audit(userId, "article.create", "ResourceArticle", created.id);
    }
    revalidatePath("/admin/resources");
    revalidatePath("/resources");
    return { ok: true, id: id ?? undefined };
  } catch (e) {
    // P2002 = Prisma unique-constraint violation (the slug column).
    const isSlugTaken =
      typeof e === "object" && e !== null && (e as { code?: string }).code === "P2002";
    return {
      ok: false,
      error: isSlugTaken
        ? "That slug is already in use."
        : "Could not save the article. Is the database running?",
    };
  }
}

export async function submitArticleForReview(articleId: string): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN", "EDITOR");
  try {
    await prisma.resourceArticle.update({
      where: { id: articleId },
      data: { status: "PENDING_REVIEW" },
    });
    await prisma.complianceReview.create({
      data: { articleId, decision: "PENDING" },
    });
    await audit(userId, "article.submit_review", "ResourceArticle", articleId);
    revalidatePath("/admin/resources");
    revalidatePath("/admin/compliance");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not submit for review." };
  }
}

export async function decideArticleReview(input: unknown): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN", "COMPLIANCE_REVIEWER");
  const parsed = reviewSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid review decision" };
  }
  const { articleId, decision, comment } = parsed.data;

  try {
    const pending = await prisma.complianceReview.findFirst({
      where: { articleId, decision: "PENDING" },
      orderBy: { createdAt: "desc" },
    });
    if (pending) {
      await prisma.complianceReview.update({
        where: { id: pending.id },
        data: { decision, comment, reviewerId: userId },
      });
    } else {
      await prisma.complianceReview.create({
        data: { articleId, decision, comment, reviewerId: userId },
      });
    }
    await prisma.resourceArticle.update({
      where: { id: articleId },
      data:
        decision === "APPROVED"
          ? { status: "APPROVED", publishedAt: new Date() }
          : { status: "REJECTED" },
    });
    await audit(userId, `article.review_${decision.toLowerCase()}`, "ResourceArticle", articleId, {
      comment,
    });
    revalidatePath("/admin/compliance");
    revalidatePath("/admin/resources");
    revalidatePath("/resources");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not record the review decision." };
  }
}

export async function archiveArticle(articleId: string): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN");
  try {
    await prisma.resourceArticle.update({
      where: { id: articleId },
      data: { status: "ARCHIVED" },
    });
    await audit(userId, "article.archive", "ResourceArticle", articleId);
    revalidatePath("/admin/resources");
    revalidatePath("/resources");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not archive the article." };
  }
}

// ---------- Leads / appointments / inquiries ----------

export async function updateLeadStatus(leadId: string, status: string): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN", "EDITOR");
  const allowed = ["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "CLOSED"];
  if (!allowed.includes(status)) return { ok: false, error: "Invalid status" };
  try {
    await prisma.lead.update({
      where: { id: leadId },
      data: { status: status as never },
    });
    await audit(userId, "lead.status", "Lead", leadId, { status });
    revalidatePath("/admin/leads");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not update the lead." };
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: string,
): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN", "EDITOR");
  const allowed = ["REQUESTED", "CONFIRMED", "COMPLETED", "CANCELLED"];
  if (!allowed.includes(status)) return { ok: false, error: "Invalid status" };
  try {
    await prisma.appointmentRequest.update({
      where: { id },
      data: { status: status as never },
    });
    await audit(userId, "appointment.status", "AppointmentRequest", id, { status });
    revalidatePath("/admin/appointments");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not update the appointment." };
  }
}

// ---------- Settings ----------

export async function updateSiteSetting(input: unknown): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN");
  const parsed = settingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid setting" };
  try {
    await prisma.siteSetting.upsert({
      where: { key: parsed.data.key },
      create: { key: parsed.data.key, value: parsed.data.value },
      update: { value: parsed.data.value },
    });
    await audit(userId, "setting.update", "SiteSetting", parsed.data.key);
    revalidatePath("/admin/settings");
    // Settings feed the public footer/contact surfaces on every marketing page.
    revalidatePath("/", "layout");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not save the setting." };
  }
}

export async function updateCalculatorAssumption(
  key: string,
  field: string,
  value: number,
): Promise<ActionResult> {
  const { userId } = await requireRole("ADMIN");
  if (!Number.isFinite(value)) return { ok: false, error: "Invalid value" };
  try {
    const config = await prisma.calculatorConfig.findUnique({ where: { key } });
    if (!config) return { ok: false, error: "Unknown calculator" };
    const current = config.assumptions as Record<string, number>;
    if (!(field in current)) return { ok: false, error: "Unknown assumption field" };
    const assumptions = { ...current, [field]: value };
    await prisma.calculatorConfig.update({ where: { key }, data: { assumptions } });
    await audit(userId, "calculator.update", "CalculatorConfig", key, { field, value });
    revalidatePath("/admin/calculators");
    revalidatePath("/tools");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not update the calculator." };
  }
}
