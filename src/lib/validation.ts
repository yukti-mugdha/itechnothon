import { z } from "zod";

export const YEAR_OPTIONS = [
  "FYJC (11th)",
  "SYJC (12th)",
  "FY Degree",
  "SY Degree",
  "TY Degree",
  "Postgraduate / Other",
] as const;

export function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s()-]/g, "");
  return cleaned;
}

export const registrationSchema = z.object({
  event_slug: z.string().min(1, "Please select an event.").max(100),
  participant_name: z
    .string()
    .trim()
    .min(2, "Participant name must be at least 2 characters.")
    .max(100, "Participant name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254)
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .transform(normalizePhone)
    .refine(
      (v) => /^\+?[0-9]{10,15}$/.test(v),
      "Please enter a valid 10–15 digit phone number."
    ),
  college: z
    .string()
    .trim()
    .min(2, "Please enter your college name.")
    .max(150, "College name is too long."),
  year_of_study: z
    .string()
    .trim()
    .min(2, "Please select your year of study.")
    .max(60),
  team_name: z.string().trim().max(80, "Team name is too long.").optional().default(""),
  team_members: z
    .array(z.string().trim().min(2, "Each team member name must be at least 2 characters.").max(100))
    .max(10)
    .optional()
    .default([]),
  cc_code: z.string().trim().max(60, "CC-code is too long.").optional().default(""),
  technical_notes: z.string().trim().max(500, "Notes must be under 500 characters.").optional().default(""),
  // Spam trap fields
  website_url: z.string().max(0).optional().default(""),
  form_started_at: z.number().optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters.").max(140),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2000),
  website_url: z.string().max(0).optional().default(""),
  form_started_at: z.number().optional(),
});

export const eventUpdateSchema = z.object({
  title: z.string().trim().min(2).max(120),
  subtitle: z.string().trim().max(200).nullable().optional(),
  category: z.enum(["cultural", "technical", "non-technical"]),
  event_type: z.string().trim().min(2).max(120),
  timing: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(4000),
  rules: z.array(z.string().trim().min(2).max(1000)).min(1).max(20),
  min_team_size: z.number().int().min(1).max(20),
  max_team_size: z.number().int().min(1).max(20),
  requires_cc_code: z.boolean(),
  is_active: z.boolean(),
});

export const settingsUpdateSchema = z.object({
  registration_open: z.boolean().optional(),
  registration_note: z.string().trim().min(2).max(500).optional(),
  fest_date_note: z.string().trim().min(2).max(300).optional(),
  venue_note: z.string().trim().min(2).max(300).optional(),
});
