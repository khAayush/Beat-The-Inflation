import { z } from "zod";

export const LEAD_INTERESTS = ["IUL", "ANNUITIES", "WEALTH_TRANSFER", "NOT_SURE"] as const;

export const leadSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(120),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().max(25).optional(),
  state: z.string().min(2, "Select your state of residence"),
  interests: z
    .array(z.enum(LEAD_INTERESTS))
    .min(1, "Select at least one area of interest"),
  bestTime: z.string().max(60).optional(),
  message: z.string().max(2000, "Please keep your message under 2,000 characters").optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Consent is required so a licensed professional can contact you",
  }),
  // Honeypot — must stay empty. Bots tend to fill every field.
  company: z.string().max(0, "Submission rejected").optional().or(z.literal("")),
});

export type LeadFormValues = z.infer<typeof leadSchema>;

export const appointmentSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(120),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().max(25).optional(),
  state: z.string().min(2, "Select your state of residence"),
  topic: z.string().min(2, "Select a topic"),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  notes: z.string().max(1000).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Consent is required to request an appointment",
  }),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name").max(120),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(2, "Please add a subject").max(160),
  message: z.string().min(10, "Tell us a bit more (at least 10 characters)").max(4000),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const articleSchema = z.object({
  title: z.string().min(4, "Title is required").max(180),
  slug: z
    .string()
    .min(3)
    .max(180)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  excerpt: z.string().min(10, "Add a short excerpt").max(400),
  content: z.string().min(50, "Article content is required"),
  categoryId: z.string().min(1, "Choose a category"),
  type: z.enum(["ARTICLE", "GUIDE", "VIDEO"]),
  tags: z.string().max(300).optional(),
  videoUrl: z
    .string()
    .url()
    .refine((u) => u.startsWith("https://"), "Video embed URL must use https://")
    .optional()
    .or(z.literal("")),
  // Either a full https:// URL or a site-relative path (e.g. /guides/file.pdf,
  // which is what the seeded guides use).
  downloadUrl: z
    .string()
    .max(500)
    .refine(
      (u) => u.startsWith("/") || (u.startsWith("https://") && URL.canParse(u)),
      "Use an https:// URL or a site-relative path like /guides/file.pdf",
    )
    .optional()
    .or(z.literal("")),
  featured: z.boolean().optional(),
});

export type ArticleFormValues = z.infer<typeof articleSchema>;

export const reviewSchema = z.object({
  articleId: z.string().min(1),
  decision: z.enum(["APPROVED", "REJECTED"]),
  comment: z.string().max(2000).optional(),
});

export const settingSchema = z.object({
  key: z.string().min(1),
  value: z.string().max(4000),
});
