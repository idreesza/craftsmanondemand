import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId, signLink } from "@/lib/reviews/rules";
import { readJson, secret, sendNewReview } from "@/lib/reviews/server";
import { site } from "@/lib/site";

const bad = (message: string, status = 422) => NextResponse.json({ error: message }, { status });

/** The customer presses Publish on /review/confirm. A press, so mail scanners can't publish by opening links. */
export async function POST(req: NextRequest) {
  const token = String((await readJson(req))?.t ?? "");
  const id = linkId(token);
  const key = secret();
  if (!id || !key) return bad("This link didn't work.");
  try {
    const review = await prisma.workerReview.findUnique({
      where: { id },
      include: { worker: { select: { id: true, email: true } } },
    });
    if (!review || !checkLink(key, "confirm", token, `${review.customerEmail}\n${review.rating}\n${review.comment}`)) {
      return bad("This link didn't work. It may be old, or you wrote a newer review and got a newer email.");
    }
    const published = await prisma.workerReview.updateMany({
      where: { id, confirmedAt: null },
      data: { confirmedAt: new Date() },
    });
    if (published.count > 0) {
      const { worker } = review;
      const workerToken = signLink(key, "worker", worker.id, 30, worker.email);
      await sendNewReview(
        worker.email,
        review,
        `${site.domain}/pro/${worker.id}`,
        `${site.domain}/rate-customer?t=${encodeURIComponent(workerToken)}&r=${review.id}`,
      );
    }
    return NextResponse.json({ message: "Your review is published. Thank you.", next: `/pro/${review.workerId}` });
  } catch (err) {
    console.error("Failed to publish review:", err);
    return bad("Something went wrong. Please press the button again in a few minutes.", 500);
  }
}
