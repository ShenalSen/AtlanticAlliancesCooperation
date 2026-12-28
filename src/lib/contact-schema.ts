import { z } from "zod";

export const enquiryTypes = ["Product sourcing", "Freight", "Customs clearance", "Storage or delivery", "Supplier partnership", "Something else"] as const;

const singleLine = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters`).regex(/^[^\r\n]*$/, "Please use a single line");

export const contactSchema = z.object({
  name: singleLine(100).min(2, "Enter your name"),
  company: singleLine(150),
  email: singleLine(200).min(1, "Enter your email address").pipe(z.email("Enter an email address like name@company.com")),
  phone: singleLine(40).refine((v) => v === "" || (/^[+()\d\s.-]+$/.test(v) && v.replace(/\D/g, "").length >= 7), "Enter a phone number like +94 11 234 5678"),
  type: z.enum(enquiryTypes, "Choose what your enquiry is about"),
  /** Shown only for freight, and never required. */
  origin: singleLine(150),
  destination: singleLine(150),
  cargo: singleLine(200),
  message: z.string().trim().min(10, "Tell us a little more, at least 10 characters").max(4000, "Please keep this under 4,000 characters"),
  /** Trap for bots. People never see it. */
  website: z.string().max(200),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactResponse = { ok: true } | { ok: false; code: "invalid" | "rate_limited" | "not_configured" | "delivery_failed" };
