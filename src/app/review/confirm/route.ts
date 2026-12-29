import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkLink, linkId, publicName } from "@/lib/reviews/rules";
import { secret } from "@/lib/reviews/server";
import { esc, message, reviewItem, shell } from "@/lib/reviews/page";

export const dynamic = "force-dynamic";

/** The link in the customer's email. It shows the wording first; only the button publishes it. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("t") || "";
  const id = linkId(token);
  const key = secret();
  const invalid = () => message("This link didn’t work", "It may be old, or you wrote a newer review and got a newer email.", 404);
  if (!id || !key) return invalid();
  try {
    const review = await prisma.workerReview.findUnique({ where: { id }, include: { worker: { select: { fullName: true } } } });
    if (!review || !checkLink(key, "confirm", token, `${review.customerEmail}\n${review.rating}\n${review.comment}`)) return invalid();
    const who = publicName(review.worker.fullName);
    if (review.confirmedAt) return message("Already published", `Your review of ${who} is on their page.`);
    return shell(
      "Publish your review",
      `<section class="wrap narrow page-head"><h1 class="serif">Your review of ${esc(who)}</h1><p class="sub">Read it over. It shows on their page only when you publish it.</p></section>
<section class="wrap narrow">
  <ul class="rv-list">${reviewItem({ ...review, confirmedAt: null }, false)}</ul>
  <form class="form" data-api="/api/reviews/confirm">
    <input type="hidden" name="t" value="${esc(token)}">
    <button class="btn btn-orange" type="submit">Publish my review</button>
    <p class="help">Not yours, or not what you wrote? Close this page and nothing is published.</p>
    <p class="rv-out" data-out aria-live="polite"></p>
  </form>
</section>`,
    );
  } catch (err) {
    console.error("Failed to load review:", err);
    return message("This page didn’t load", "Please try again in a few minutes.", 500);
  }
}
