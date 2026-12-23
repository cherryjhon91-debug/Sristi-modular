import { z } from "zod";
import { products } from "./products";

export const requirements = [...products.map((p) => p.name), "Something else"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Use 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(20, "Enter a valid phone number.")
    .regex(/^\+?[\d\s()-]+$/, "Enter a phone number using digits only.")
    .refine((v) => { const n = v.replace(/\D/g, "").length; return n >= 10 && n <= 15; }, "Enter a phone number with at least 10 digits."),
  email: z.email("Enter an email address like name@company.com.").max(200),
  requirement: z.enum(requirements, "Choose what you need."),
  message: z.string().trim().min(10, "Tell us a little more, at least 10 characters.").max(3000, "Use 3,000 characters or fewer."),
  // Hidden from people. Bots tend to fill it in.
  website: z.string().max(200).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of error.issues) out[String(i.path[0])] ??= i.message;
  return out;
}
