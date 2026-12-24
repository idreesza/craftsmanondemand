import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().min(2, "Enter your full name").max(120),
  email: z.string().email("Enter a valid email"),
  phone: z.string().max(30).optional().or(z.literal("")),
  zipcode: z
    .string()
    .regex(/^\d{5}$/, "Enter a 5-digit zip code"),
  category: z.string().min(1, "Choose a service"),
  title: z.string().min(4, "Give the job a short title").max(120),
  description: z.string().min(10, "Add a few details about the job").max(2000),
  preferredDate: z.string().max(60).optional().or(z.literal("")),
  budgetMin: z.coerce.number().int().nonnegative().optional(),
  budgetMax: z.coerce.number().int().nonnegative().optional(),
  source: z.string().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const craftsmanApplicationSchema = z.object({
  fullName: z.string().min(2, "Enter your full name").max(120),
  businessName: z.string().max(150).optional().or(z.literal("")),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a phone number").max(30),
  zipcode: z
    .string()
    .regex(/^\d{5}$/, "Enter a 5-digit zip code"),
  trades: z.array(z.string()).min(1, "Pick at least one trade"),
  yearsExperience: z.coerce.number().int().nonnegative().optional(),
  portfolioUrl: z
    .string()
    .url("Enter a full URL (including https://)")
    .optional()
    .or(z.literal("")),
  notes: z.string().max(2000).optional().or(z.literal("")),
});

export type CraftsmanApplicationInput = z.infer<typeof craftsmanApplicationSchema>;

// Worker signup (worker-first marketplace)
export const workerTradeSchema = z
  .object({
    slug: z.string().min(1).max(60),
    yearsExperience: z.coerce.number().int().min(0).max(70),
    pricingType: z.enum(["HOURLY", "PER_JOB"]),
    hourlyRate: z.coerce.number().positive().max(1000).optional(),
    minHours: z.coerce.number().int().min(1).max(24).optional(),
    flatPrice: z.coerce.number().positive().max(100000).optional(),
  })
  .refine(
    (v) => (v.pricingType === "HOURLY" ? v.hourlyRate !== undefined : v.flatPrice !== undefined),
    { message: "Add a price" }
  );

export const workerSignupSchema = z
  .object({
    fullName: z.string().trim().min(2).max(120),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[^\d+]/g, ""))
      .pipe(z.string().regex(/^\+?1?\d{10}$/, "Enter a US mobile number")),
    email: z.string().trim().toLowerCase().email(),
    locale: z.string().max(10),
    zipcode: z.string().regex(/^\d{5}$/),
    radiusMiles: z.coerce.number().int().min(1).max(15),
    trades: z.array(workerTradeSchema).max(5), // first one is the main trade
    customTalent: z.string().trim().max(500).optional().or(z.literal("")),
    agreeIndependent: z.literal(true),
    agreeTerms: z.literal(true),
    source: z.string().max(60).optional(),
    // Work photos already uploaded to Vercel Blob (see /api/photos/upload)
    photos: z
      .array(
        z.object({
          tradeSlug: z.string().min(1).max(60),
          kind: z.enum(["REGULAR", "BEFORE", "AFTER"]),
          url: z
            .string()
            .url()
            .max(500)
            .refine((u) => {
              try {
                const h = new URL(u);
                return h.protocol === "https:" && h.hostname.endsWith(".public.blob.vercel-storage.com");
              } catch {
                return false;
              }
            }, "Bad photo link"),
        })
      )
      .max(20)
      .optional(),
  })
  .refine((v) => v.trades.length > 0 || (v.customTalent && v.customTalent.length > 2), {
    message: "Pick at least one skill or describe your own",
    path: ["trades"],
  });

export type WorkerSignupInput = z.infer<typeof workerSignupSchema>;
