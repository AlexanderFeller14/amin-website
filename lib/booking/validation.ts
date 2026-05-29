import { z } from "zod";
import { locales } from "@/lib/i18n/config";
import { MEETING_FORMATS } from "./config";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

/** Validates a client-submitted booking request. */
export const bookingInputSchema = z
  .object({
    format: z.enum(MEETING_FORMATS),
    /** ISO instant of the chosen slot start. */
    start: z
      .string()
      .refine((v) => !Number.isNaN(Date.parse(v)), { message: "invalid_start" }),
    name: z.string().trim().min(2).max(120),
    email: z.email().max(200),
    phone: optionalText(40),
    birthYear: z.preprocess(
      (v) => (v === "" || v === null || v === undefined ? undefined : v),
      z.coerce.number().int().min(1900).max(new Date().getFullYear()).optional(),
    ),
    topic: optionalText(120),
    message: optionalText(2000),
    locale: z.enum(locales),
    /** Privacy consent; must be explicitly true. */
    consent: z.literal(true),
    /** Honeypot: real users never fill this. Must be empty. */
    company: z.string().max(0).optional(),
  })
  .superRefine((val, ctx) => {
    // For a phone consultation we need a number to call back.
    if (val.format === "phone" && !val.phone) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "phone_required" });
    }
  });

export type BookingInput = z.infer<typeof bookingInputSchema>;
