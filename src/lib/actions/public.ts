"use server";

import { prisma } from "@/lib/prisma";
import { appointmentSchema, inquirySchema, leadSchema } from "@/lib/validators";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

const DB_DOWN_MESSAGE =
  "We couldn't save your request right now. Please try again shortly or email us directly.";

export async function createLead(input: unknown): Promise<ActionResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission" };
  }
  // Honeypot tripped — pretend success, store nothing.
  if (parsed.data.company) return { ok: true };

  try {
    await prisma.lead.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        state: parsed.data.state,
        interests: parsed.data.interests,
        bestTime: parsed.data.bestTime,
        message: parsed.data.message,
        consent: parsed.data.consent,
        source: "website",
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: DB_DOWN_MESSAGE };
  }
}

export async function createAppointmentRequest(input: unknown): Promise<ActionResult> {
  const parsed = appointmentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission" };
  }
  if (parsed.data.company) return { ok: true };

  try {
    await prisma.appointmentRequest.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        state: parsed.data.state,
        topic: parsed.data.topic,
        preferredDate: parsed.data.preferredDate ? new Date(parsed.data.preferredDate) : null,
        preferredTime: parsed.data.preferredTime,
        notes: parsed.data.notes,
        consent: parsed.data.consent,
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: DB_DOWN_MESSAGE };
  }
}

export async function createInquiry(input: unknown): Promise<ActionResult> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission" };
  }
  if (parsed.data.company) return { ok: true };

  try {
    await prisma.contactInquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        subject: parsed.data.subject,
        message: parsed.data.message,
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: DB_DOWN_MESSAGE };
  }
}
