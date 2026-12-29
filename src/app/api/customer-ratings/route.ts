import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkLink, emailKey, linkId } from "@/lib/reviews/rules";
import { allow, DAY, readJson, secret } from "@/lib/reviews/server";

const schema = z.object({
  t: z.string().max(300),
  reviewId: z.string().max(60).optional(),
  name: z.string().trim().max(80).optional(),
  email: z.string().trim().toLowerCase().max(200).optional(),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(1000).optional(),
});

const bad = (message: string, status = 422) => NextResponse.json({ error: message }, { status });

/** A worker's private rating of a customer. Needs the signed link that was emailed to that worker. */
export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await readJson(req));
  if (!parsed.success) return bad("Please pick a star rating.");
  const d = parsed.data;
  const workerId = linkId(d.t);
  const key = secret();
  if (!workerId || !key) return bad("This link didn't work.");
  try {
    const worker = await prisma.worker.findUnique({ where: { id: workerId }, select: { email: true } });
    if (!worker || !checkLink(key, "worker", d.t, worker.email)) return bad("This link didn't work. Ask for a new one from your page.");

    // From a review email the customer is taken from that review; their address is never shown to the worker.
    let customer: { name: string; email: string };
    if (d.reviewId) {
      const review = await prisma.workerReview.findFirst({
        where: { id: d.reviewId, workerId, confirmedAt: { not: null } },
        select: { customerName: true, customerEmail: true },
      });
      if (!review) return bad("We couldn't find that customer.", 404);
      customer = { name: review.customerName, email: review.customerEmail };
    } else {
      const email = z.string().email().safeParse(d.email);
      if (!d.name || d.name.length < 2 || !email.success) return bad("Please add the customer's name and email.");
      customer = { name: d.name, email: email.data };
    }
    const customerKey = emailKey(customer.email);
    if (customerKey === emailKey(worker.email)) return bad("You can't rate yourself.");
    if (!(await allow(`rate-worker:${workerId}`, 20, DAY))) return bad("That's a lot for one day. Please try again tomorrow.", 429);

    const data = { customerName: customer.name, customerEmail: customer.email, rating: d.rating, comment: d.comment || null };
    await prisma.customerRating.upsert({
      where: { workerId_customerKey: { workerId, customerKey } },
      create: { ...data, workerId, customerKey },
      update: data,
    });
    return NextResponse.json({ message: "Saved. Only you and the Crafty team can see it." });
  } catch (err) {
    console.error("Failed to save customer rating:", err);
    return bad("Something went wrong. Please try again.", 500);
  }
}
