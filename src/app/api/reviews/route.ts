import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { emailKey, hasContactOrLink, signLink } from "@/lib/reviews/rules";
import { allow, DAY, readJson, secret, sendAlreadyReviewed, sendConfirmReview, visitor } from "@/lib/reviews/server";

const yesNo = z.enum(["yes", "no"]).optional().transform((v) => (v === undefined ? null : v === "yes"));
const schema = z.object({
  workerId: z.string().min(1).max(60),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(200),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(10).max(1000),
  onTime: yesNo,
  protectiveGear: yesNo,
  rightTools: yesNo,
  organized: yesNo,
  website: z.string().max(200).optional(), // hidden field that only bots fill in
});

const bad = (message: string, status = 422) => NextResponse.json({ error: message }, { status });
const sent = () => NextResponse.json({ message: "Check your email. Your review shows once you publish it from the link we sent." });

/** A customer's review of a worker. Saved unpublished until the customer confirms by email. */
export async function POST(req: NextRequest) {
  const body = await readJson(req);
  if (!body) return bad("Something went wrong. Please try again.", 400);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return bad("Please add your name, your email, a star rating and a comment of at least 10 characters.");
  }
  const d = parsed.data;
  if (d.website) return sent();
  if (hasContactOrLink(d.comment) || hasContactOrLink(d.name)) {
    return bad("Please leave out links, email addresses and phone numbers.");
  }
  const key = secret();
  if (!key) return bad("Reviews are not set up yet.", 503);

  try {
    const worker = await prisma.worker.findUnique({ where: { id: d.workerId }, select: { id: true, fullName: true, email: true } });
    if (!worker) return bad("We couldn't find that worker.", 404);
    const customerKey = emailKey(d.email);
    if (customerKey === emailKey(worker.email)) return bad("You can't review your own page.");

    if (!(await allow(`review-ip:${visitor(req)}`, 5, DAY)) || !(await allow(`review-email:${customerKey}`, 3, DAY))) {
      return bad("That's a lot of reviews in one day. Please try again tomorrow.", 429);
    }

    const existing = await prisma.workerReview.findUnique({
      where: { workerId_customerKey: { workerId: worker.id, customerKey } },
      select: { confirmedAt: true },
    });
    if (existing?.confirmedAt) {
      // Same answer as a new review, so the form never tells who has reviewed whom.
      await sendAlreadyReviewed(d.email, worker.fullName);
      return sent();
    }

    const data = {
      customerName: d.name,
      customerEmail: d.email,
      rating: d.rating,
      comment: d.comment,
      onTime: d.onTime,
      protectiveGear: d.protectiveGear,
      rightTools: d.rightTools,
      organized: d.organized,
    };
    const review = await prisma.workerReview.upsert({
      where: { workerId_customerKey: { workerId: worker.id, customerKey } },
      create: { ...data, workerId: worker.id, customerKey },
      update: data,
    });
    // The link is tied to this exact wording, so an older email can't publish a newer text.
    const token = signLink(key, "confirm", review.id, 14, `${review.customerEmail}\n${review.rating}\n${review.comment}`);
    if (!(await sendConfirmReview(d.email, worker.fullName, token))) {
      return bad("We couldn't send the confirmation email, so nothing was published. Please try again later.", 502);
    }
    return sent();
  } catch (err) {
    console.error("Failed to save review:", err);
    return bad("Something went wrong saving your review. Please try again.", 500);
  }
}
