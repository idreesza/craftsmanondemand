import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";
import { esc, message, reviewItem, shell } from "@/lib/reviews/page";

export const dynamic = "force-dynamic";

/** The owner's link from a report email. Nothing changes until the button is pressed. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("t") || "";
  const id = linkId(token);
  const key = secret();
  const invalid = () => message("This link didn’t work", "It may be old or copied only in part.", 404);
  if (!id || !key || !checkLink(key, "remove", token)) return invalid();
  try {
    const review = await prisma.workerReview.findUnique({
      where: { id },
      include: {
        conversation: { select: { customerDoneAt: true, workerDoneAt: true, messages: { select: { fromWorker: true } } } },
      },
    });
    if (!review) return invalid();
    if (review.hiddenAt) return message("Already removed", "This review no longer shows on the site.");
    return shell(
      "Remove a review",
      `<section class="wrap narrow page-head"><h1 class="serif">Remove this review?</h1><p class="sub">It stops showing on the worker’s page.</p></section>
<section class="wrap narrow">
  <ul class="rv-list">${reviewItem(review, false)}</ul>
  <form class="form" data-api="/api/reviews/hide">
    <input type="hidden" name="t" value="${esc(token)}">
    <button class="btn btn-orange" type="submit">Remove the review</button>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>`,
    );
  } catch (err) {
    console.error("Failed to load review:", err);
    return message("This page didn’t load", "Please try again in a few minutes.", 500);
  }
}
